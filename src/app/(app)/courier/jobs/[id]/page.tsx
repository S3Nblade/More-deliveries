import { notFound } from "next/navigation";
import { DeliveryCard } from "@/components/delivery-card";
import { MockMap } from "@/components/mock-map";
import { Button, Section, Shell } from "@/components/ui";
import { deliveries } from "@/lib/sample-data";

export default async function CourierJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const delivery = deliveries.find((item) => item.id === id);
  if (!delivery) notFound();
  const acceptedView = delivery.courier_id === "courier-1" || delivery.status !== "open";
  return (
    <Shell>
      <h1 className="text-3xl font-black">פרטי משלוח</h1>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Section title={acceptedView ? "פרטים מלאים לשליח שהוקצה" : "פרטים לפני קבלה"}>
          <DeliveryCard delivery={delivery} privateView={acceptedView} />
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {!acceptedView && <Button>קבל משלוח</Button>}
            <Button variant="secondary">סמן נאסף</Button>
            <Button variant="secondary">סמן נמסר</Button>
            <Button variant="danger">דווח בעיה</Button>
          </div>
        </Section>
        <Section title="מיקום">
          <MockMap deliveries={[delivery]} exact={acceptedView} />
        </Section>
      </div>
    </Shell>
  );
}
