import type { OverviewRequestQuery, OverviewResponse } from "../contracts/overview";
import type { CreateExpenseRequest, ExpenseListResponse, ExpenseRecord, ExpenseReviewRequest } from "../contracts/expenses";
import type { ApprovalDecisionRequest, ApprovalDecisionResponse, ApprovalListResponse } from "../contracts/approvals";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string) { super(message); }
}

/** Pass Clerk's getToken (from useAuth) so every request carries the signed-in session. */
export function createApi(getToken: () => Promise<string | null>, baseUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000") {
  async function request<T>(path: string, body?: unknown, idempotencyKey?: string): Promise<T> {
    const response = await fetch(`${baseUrl}/api/v1/organizations${path}`, {
      method: body ? "POST" : "GET",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${await getToken()}`,
        "Content-Type": "application/json",
        ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await response.json().catch(() => null);
    if (!response.ok || !json) {
      throw new ApiError(response.status, json?.error?.code ?? "SERVICE_UNAVAILABLE", json?.error?.message ?? "Request failed");
    }
    return json as T;
  }
  const query = (values: object) => {
    const params = new URLSearchParams(Object.entries(values).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)]));
    return params.size ? `?${params}` : "";
  };
  return {
    organizations: () => request<{ data: { id: string; name: string; currency: string }[] }>(""),
    overview: (org: string, q: OverviewRequestQuery = {}) => request<OverviewResponse>(`/${org}/overview${query(q)}`),
    saveDepartment: (org: string, body: { name: string; budgetMinor: number }) => request(`/${org}/departments`, body),
    expenses: (org: string) => request<ExpenseListResponse>(`/${org}/expenses`),
    createExpense: (org: string, body: Omit<CreateExpenseRequest, "employeeId" | "currency">, key: string) =>
      request<{ data: ExpenseRecord }>(`/${org}/expenses`, body, key),
    reviewExpense: (org: string, id: string, body: ExpenseReviewRequest, key: string) =>
      request<{ data: ExpenseRecord }>(`/${org}/expenses/${id}/review`, body, key),
    approvals: (org: string) => request<ApprovalListResponse>(`/${org}/approvals`),
    decide: (org: string, id: string, body: ApprovalDecisionRequest) =>
      request<ApprovalDecisionResponse>(`/${org}/approvals/${id}/decision`, body),
  };
}
