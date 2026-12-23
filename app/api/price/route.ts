export const dynamic = 'force-dynamic';
export function GET() {
  return Response.json({price: 12500}, {headers: {'Cache-Control': 'no-store'}});
}
