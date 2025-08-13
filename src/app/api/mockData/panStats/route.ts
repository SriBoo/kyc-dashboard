export async function GET() {
  return Response.json({
    solicited: 400,
    received: 350,
    consumed: 300,
    pending: 50,
    withImage: 250,
    withoutImage: 256,
  });
}