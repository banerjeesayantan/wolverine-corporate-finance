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

export function createApi(
  getToken: TokenProvider,
  baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000",
) {
  const origin = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;

  async function request<T>(
    path: string,
    body?: unknown,
    idempotencyKey?: string,
  ): Promise<T> {
    const token = await getToken();
    if (!token) {
      throw new ApiError(401, "UNAUTHENTICATED", "Your session has expired. Sign in again.");
    }

    const response = await fetch(`${origin}/api/v1/organizations${path}`, {
      method: body === undefined ? "GET" : "POST",
      cache: "no-store",
      credentials: "include",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    const json: unknown = await response.json().catch(() => null);
    if (!response.ok || json === null || typeof json !== "object") {
      const error = json && typeof json === "object" && "error" in json
        ? (json as { error?: { code?: string; message?: string } }).error
        : undefined;
      throw new ApiError(
        response.status,
        error?.code ?? "SERVICE_UNAVAILABLE",
        error?.message ?? "The finance service could not complete the request.",
      );
    }

    return json as T;
  }

  const query = (values: Record<string, string | number | boolean | undefined>) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(values)) {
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
