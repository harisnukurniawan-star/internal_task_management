-- Weekly self-feedback is mandatory for every active Staff account on Thursday/Friday WIB.
-- Keep ownership/RLS and supervisor-only calibration boundaries unchanged.
create or replace function public.weekly_feedback_guard_insert()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
  local_now timestamp;
  weekday integer;
  this_monday date;
begin
  local_now := now() at time zone 'Asia/Jakarta';
  weekday := extract(isodow from local_now)::int;
  this_monday := date_trunc('week', local_now)::date;

  if weekday not in (4, 5) or new.week_start <> this_monday then
    raise exception 'Feedback wajib dikirim pada Kamis atau Jumat untuk minggu berjalan WIB'
      using errcode = '23514';
  end if;

  if new.calibration_status <> 'pending' or
     new.calibration_performance is not null or
     new.calibration_contribution is not null or
     new.calibration_collaboration is not null or
     new.calibration_note is not null or
     new.calibrated_by is not null or
     new.calibrated_at is not null then
    raise exception 'Kalibrasi hanya dapat dilakukan oleh atasan';
  end if;
  return new;
end $$;
