import type { OverviewRequestQuery, OverviewResponse } from "../contracts/overview";
import type {
  CreateExpenseRequest,
  DepartmentRecord,
  ExpenseListResponse,
  ExpenseRecord,
  ExpenseReviewRequest,
} from "../contracts/expenses";
import type {
  ApprovalDecisionRequest,
  ApprovalDecisionResponse,
  ApprovalListResponse,
} from "../contracts/approvals";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type TokenProvider = () => Promise<string | null>;
type QueryValue = string | number | boolean | undefined;

function normalizeOrigin(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ApiError(0, "INVALID_API_URL", "The finance API URL is invalid.");
  }

  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new ApiError(0, "INVALID_API_URL", "The finance API URL must be a plain HTTP(S) origin.");
  }

  return url.toString().replace(/\/$/, "");
}

export function createApi(
  getToken: TokenProvider,
  baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
) {
  const origin = normalizeOrigin(baseUrl);

  async function request<T>(
    path: string,
    body?: unknown,
    idempotencyKey?: string,
  ): Promise<T> {
    let token: string | null;
    try {
      token = await getToken();
    } catch {
      throw new ApiError(401, "UNAUTHENTICATED", "Your session could not be verified. Sign in again.");
    }

    if (!token) {
      throw new ApiError(401, "UNAUTHENTICATED", "Your session has expired. Sign in again.");
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15_000);

    try {
      let response: Response;
      try {
        response = await fetch(`${origin}/api/v1/organizations${path}`, {
          method: body === undefined ? "GET" : "POST",
          cache: "no-store",
          credentials: "omit",
          signal: controller.signal,
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            ...(body === undefined ? {} : { "Content-Type": "application/json" }),
            ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
          },
          body: body === undefined ? undefined : JSON.stringify(body),
        });
      } catch {
        if (controller.signal.aborted) {
          throw new ApiError(408, "REQUEST_TIMEOUT", "The finance service took too long to respond. Try again.");
        }
        throw new ApiError(0, "NETWORK_ERROR", "The finance service could not be reached. Check your connection and try again.");
      }

      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const error = payload && typeof payload === "object" && "error" in payload
          ? (payload as { error?: { code?: string; message?: string } }).error
          : undefined;
        throw new ApiError(
          response.status,
          error?.code ?? "SERVICE_ERROR",
          error?.message ?? "The finance service could not complete the request.",
        );
      }

      if (payload === null || typeof payload !== "object") {
        throw new ApiError(response.status, "INVALID_RESPONSE", "The finance service returned an invalid response.");
      }

      return payload as T;
    } finally {
      clearTimeout(timeout);
    }
  }

  const query = <T extends object>(values: T) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(values as Record<string, QueryValue>)) {
      if (value !== undefined) params.set(key, String(value));
    }
    const encoded = params.toString();
    return encoded ? `?${encoded}` : "";
  };

  return {
    organizations: () =>
      request<{ data: { id: string; name: string; currency: string }[] }>(""),
    overview: (org: string, filters: OverviewRequestQuery = {}) =>
      request<OverviewResponse>(`/${encodeURIComponent(org)}/overview${query(filters)}`),
    saveDepartment: (org: string, body: { name: string; budgetMinor: number }) =>
      request<{ data: DepartmentRecord }>(`/${encodeURIComponent(org)}/departments`, body),
    expenses: (org: string) =>
      request<ExpenseListResponse>(`/${encodeURIComponent(org)}/expenses`),
    createExpense: (
      org: string,
      body: Omit<CreateExpenseRequest, "employeeId" | "currency">,
      key: string,
    ) => request<{ data: ExpenseRecord }>(`/${encodeURIComponent(org)}/expenses`, body, key),
    reviewExpense: (
      org: string,
      id: string,
      body: ExpenseReviewRequest,
      key: string,
    ) => request<{ data: ExpenseRecord; auditEventId: string; decidedAt: string }>(
      `/${encodeURIComponent(org)}/expenses/${encodeURIComponent(id)}/review`,
      body,
      key,
    ),
    approvals: (org: string) =>
      request<ApprovalListResponse>(`/${encodeURIComponent(org)}/approvals`),
    decide: (
      org: string,
      id: string,
      body: ApprovalDecisionRequest,
      key: string,
    ) => request<ApprovalDecisionResponse>(
      `/${encodeURIComponent(org)}/approvals/${encodeURIComponent(id)}/decision`,
      body,
      key,
    ),
  };
}
