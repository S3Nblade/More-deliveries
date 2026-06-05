insert into public.users (id, email, full_name, phone, role) values
('00000000-0000-0000-0000-000000000001', 'admin@more-deliveries.local', 'מור מנהל', '0501112233', 'admin'),
('00000000-0000-0000-0000-000000000002', 'owner@more-deliveries.local', 'רותם מסעדות', '0522223344', 'restaurant'),
('00000000-0000-0000-0000-000000000003', 'courier1@more-deliveries.local', 'איתי שליח', '0533334455', 'courier'),
('00000000-0000-0000-0000-000000000004', 'courier2@more-deliveries.local', 'נועה שליחה', '0544445566', 'courier')
on conflict (id) do nothing;

insert into public.restaurants (id, owner_user_id, name, address, phone, lat, lng) values
('10000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000002', 'סביח העיר', 'אבן גבירול 48, תל אביב', '03-5551111', 32.0782, 34.7812)
on conflict (id) do nothing;

insert into public.couriers (id, user_id, display_name, phone, vehicle_type, is_active) values
('20000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 'איתי', '0533334455', 'scooter', true),
('20000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000004', 'נועה', '0544445566', 'bike', true)
on conflict (id) do nothing;

insert into public.pricing_rules (name, min_km, max_km, base_price_nis, price_per_extra_km, is_active) values
('0-2 km', 0, 2, 18, null, true),
('2-4 km', 2, 4, 22, null, true),
('4-6 km', 4, 6, 27, null, true),
('6-8 km', 6, 8, 32, null, true),
('8+ km', 8, null, 32, 4, true);

insert into public.deliveries (
  id, restaurant_id, courier_id, customer_name, customer_phone, customer_address,
  exact_lat, exact_lng, public_lat, public_lng, price_nis, distance_km, status,
  receipt_image_url, ocr_raw_text, ocr_confidence, notes
) values
('30000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', null, 'דנה כהן', '0525551234', 'דיזנגוף 125, תל אביב', 32.0806, 34.7746, 32.0809, 34.7750, 22, 2.1, 'open', '/receipt-placeholder.svg', 'Mock OCR text', 0.870, 'הערת מסעדה ללא מידע פרטי'),
('30000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'עמית לוי', '0507771122', 'הרצל 20, ראשון לציון', 31.9647, 34.8048, 31.9651, 34.8052, 52, 12.7, 'accepted', '/receipt-placeholder.svg', 'Mock OCR text', 0.910, 'להתקשר בהגעה')
on conflict (id) do nothing;

insert into public.delivery_status_events (delivery_id, user_id, old_status, new_status, note) values
('30000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000003', 'open', 'accepted', 'השליח קיבל את המשלוח');

insert into public.courier_payouts (courier_id, delivery_id, amount_nis, completed_at) values
('20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 52, '2026-06-01T18:20:00.000Z');

insert into public.billing_entries (restaurant_id, delivery_id, description, amount_nis, status) values
('10000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000002', 'משלוח ראשון לציון', 52, 'disputed');

insert into public.manager_actions (delivery_id, actor_user_id, target_user_id, type, note, amount_nis) values
('30000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000003', 'compensation', 'פיצוי לשליח על המתנה במסעדה', 10);
