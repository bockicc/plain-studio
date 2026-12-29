import postgres from 'postgres';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn('[db] DATABASE_URL is not set. API routes that need DB will fail.');
}

export const sql = postgres(databaseUrl ?? 'postgresql://postgres:postgres@127.0.0.1:5432/postgres', {
  max: 5,
  idle_timeout: 20,
  connect_timeout: 10,
});

export type ContactInquiryRow = {
  id: number;
  full_name: string;
  email: string;
  inquiry_types: string[];
  message: string;
  locale: 'sr' | 'en';
  delivery_status: 'pending_mail' | 'sent' | 'failed';
  created_at: string;
};

export async function insertInquiry(input: {
  fullName: string;
  email: string;
  inquiryTypes: string[];
  message: string;
  locale: 'sr' | 'en';
}): Promise<ContactInquiryRow> {
  const rows = await sql<ContactInquiryRow[]>`
    insert into contact_inquiries (
      full_name,
      email,
      inquiry_types,
      message,
      locale,
      delivery_status
    ) values (
      ${input.fullName},
      ${input.email},
      ${sql.json(input.inquiryTypes)},
      ${input.message},
      ${input.locale},
      'pending_mail'
    )
    returning *
  `;
  return rows[0];
}

export async function listInquiries(limit = 50): Promise<ContactInquiryRow[]> {
  const safeLimit = Math.max(1, Math.min(200, limit));
  return sql<ContactInquiryRow[]>`
    select * from contact_inquiries
    order by created_at desc
    limit ${safeLimit}
  `;
}

export async function markInquiryDeliveryStatus(id: number, status: 'pending_mail' | 'sent' | 'failed') {
  await sql`update contact_inquiries set delivery_status = ${status} where id = ${id}`;
}
