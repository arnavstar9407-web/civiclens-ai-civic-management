insert into public.departments (name) values
 ('Roads & Transport'), ('Solid Waste'), ('Water Supply'), ('Street Lighting'), ('Drainage'), ('Public Works'), ('General Services')
 on conflict (name) do nothing;
insert into public.profiles (id, display_name, role) values
 ('00000000-0000-4000-8000-000000000001', 'Fictional demo citizen', 'citizen')
 on conflict (id) do nothing;
insert into public.complaints (id, reporter_id, title, description, category, severity, status, location, latitude, longitude, created_at) values
 ('CL-1001','00000000-0000-4000-8000-000000000001','Pothole near MG Road junction','Deep potholes are slowing traffic near the junction.','Road damage','High','Pending','MG Road, Bengaluru',12.9756,77.6069,now()-interval '1 day'),
 ('CL-1002','00000000-0000-4000-8000-000000000001','Overflowing waste bins','Waste bins have been overflowing since yesterday.','Garbage accumulation','Medium','In progress','Indiranagar, Bengaluru',12.9784,77.6408,now()-interval '6 days'),
 ('CL-1003','00000000-0000-4000-8000-000000000001','Water pipe leakage','Water is collecting along the roadside from a leaking pipe.','Water leakage','High','Resolved','Richmond Town, Bengaluru',12.9634,77.5986,now()-interval '11 days'),
 ('CL-1004','00000000-0000-4000-8000-000000000001','Streetlight out on 12th Main','Two streetlights are not working after sunset.','Streetlight failure','Low','In progress','12th Main, Bengaluru',12.9719,77.6444,now()-interval '16 days'),
 ('CL-1005','00000000-0000-4000-8000-000000000001','Blocked roadside drain','The drain is blocked and rainwater is pooling on the road.','Drainage problems','High','Pending','Shivajinagar, Bengaluru',12.9821,77.6052,now()-interval '21 days'),
 ('CL-1006','00000000-0000-4000-8000-000000000001','Damaged park bench','A public bench has a broken seat in the park.','Public property damage','Medium','Resolved','Cubbon Park, Bengaluru',12.9763,77.5929,now()-interval '26 days')
 on conflict (id) do nothing;
insert into public.complaint_assignments (complaint_id, department_id)
 select c.id, d.id from public.complaints c join public.departments d on d.name = case c.category
 when 'Road damage' then 'Roads & Transport' when 'Garbage accumulation' then 'Solid Waste'
 when 'Water leakage' then 'Water Supply' when 'Streetlight failure' then 'Street Lighting'
 when 'Drainage problems' then 'Drainage' when 'Public property damage' then 'Public Works' else 'General Services' end
 where c.id in ('CL-1001','CL-1002','CL-1003','CL-1004','CL-1005','CL-1006')
 on conflict (complaint_id) do nothing;
insert into public.status_history (complaint_id,status,note,created_at)
 select id,'Pending','Report submitted',created_at from public.complaints c
 where id in ('CL-1001','CL-1002','CL-1003','CL-1004','CL-1005','CL-1006')
 and not exists (select 1 from public.status_history h where h.complaint_id=c.id);
insert into public.status_history (complaint_id,status,note,created_at)
 select id,status,'Department update',created_at+interval '1 hour' from public.complaints c
 where status <> 'Pending' and id in ('CL-1001','CL-1002','CL-1003','CL-1004','CL-1005','CL-1006')
 and not exists (select 1 from public.status_history h where h.complaint_id=c.id and h.status=c.status);
insert into public.notifications (profile_id, complaint_id, message)
 select reporter_id,id,'Your report was submitted.' from public.complaints c where id='CL-1001'
 and not exists (select 1 from public.notifications n where n.complaint_id=c.id and n.message='Your report was submitted.');
