// 빈 본문도 실제 fetch처럼 json() 호출 시 파싱에 실패해야 한다.
export function mockJsonResponse(body, { status = 200 } = {}) {
  return body === undefined ? new Response(null, { status }) : Response.json(body, { status });
}
