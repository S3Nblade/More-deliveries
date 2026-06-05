import { notFound } from "next/navigation";
import { DeliveryCard } from "@/components/delivery-card";
import { IsraelMap } from "@/components/israel-map";
import { Button, Section, Shell } from "@/components/ui";
import { deliveries, restaurants } from "@/lib/sample-data";

export default async function CourierJobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const delivery = deliveries.find((item) => item.id === id);
  if (!delivery) notFound();
  const acceptedView = true;
  return (
    <Shell>
      <h1 className="text-3xl font-black">פרטי משלוח</h1>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <Section title={acceptedView ? "פרטים מלאים לשליח שהוקצה" : "פרטים לפני קבלה"}>
          <DeliveryCard delivery={delivery} privateView={acceptedView} />
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {delivery.status === "open" && <Button>קח והתחל משלוח</Button>}
            <Button variant="secondary">סמן נאסף</Button>
            <Button variant="secondary">סמן נמסר</Button>
            <Button variant="danger">בטל משלוח</Button>
            <Button variant="danger">דווח בעיה</Button>
          </div>
        </Section>
        <Section title="מפת מסלול וניווט">
          <IsraelMap deliveries={[delivery]} restaurant={restaurants[0]} activeDelivery={delivery} exact={acceptedView} />
        </Section>
      </div>
    </Shell>
  );
}
