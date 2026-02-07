-- Insert sample shelters
INSERT INTO shelters (id, name, location, avatar) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Safe Haven Shelter', 'San Francisco, CA', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpA_JqNJA-j3c1khmJQYzfyWA8NleUsAE5tJClHfBhVOHIr5kJQoXJ8ctyuRy2oblCi82XvkU6DwMFdmPKnztYLRHVU9oIkOsLX45C7v-ddzZ_dLJZ9Oxxuy9M8VGGe2a7nPBteBh8uEWPzhKvrFffD1-eInCGNUcbPIK3rwRGUKvwT8GoCTMQLre_MSLGL6YTF3FRHJn3w1w5ZEtZZ5MRiC1U81-eryKlzmxr-YUrjh7TOQ5fhfkwDFOf0w1-WUS0ZDJ70dwGHd0E'),
('550e8400-e29b-41d4-a716-446655440002', 'Paws Haven', 'San Jose, CA', NULL),
('550e8400-e29b-41d4-a716-446655440003', 'Husky Rescue', 'Fremont, CA', NULL),
('550e8400-e29b-41d4-a716-446655440004', 'Kitty Corner', 'Oakland, CA', NULL),
('550e8400-e29b-41d4-a716-446655440005', 'Small Dog Rescue', 'San Francisco, CA', NULL)
ON CONFLICT (id) DO NOTHING;

-- Insert sample pets
INSERT INTO pets (id, name, category, breed, age, distance, gender, weight, health, description, image, shelter_id) VALUES
('550e8400-e29b-41d4-a716-446655440101', 'Buddy', 'Dog', 'Golden Retriever', '2 Years', '2.5 miles', 'Male', '65 lbs', 'Excellent', 'Buddy is a high-energy, loving Golden Retriever who was rescued from a local community center. He''s a true people-pleaser and gets along wonderfully with other dogs and children.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgPNH1JicHjphSaeUm7y9985fnhFEcrMgregfBwT_YOMxfFZj9dfGMkqIysBZRjSUzTE0fzYp36Rz_Nas1qK0a0ZGebcfN0T1qChuljUprn-hqkx1CuOJ87qElQ7G1OQ4Qf0LL8O4R5cuMy0tKBth2wrhzZDZiqftdI3uzU6O0nYiGBUvsBomImt8RRzCtRdqOTD3CZXm4E3zojAcLctwk2avGcYxDtSYWg60n1VrfJfIh0OSWqwR3pbOkCKa3G6kSp0C2PDEOd9BG', '550e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440102', 'Luna', 'Dog', 'Golden Retriever', '2y', '3.2 mi', 'Female', '12 lbs', 'Good', 'Luna is a playful puppy looking for a warm home.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDji3kOSXcgc0DtR5_ooq69Jali8y78pkUjPHRbffN3lhjjJ03rqTy_mqKa-bJeYdbNNhsJsw8A7s4f3b-ptWT4izq7uB8B3lpsHChTcqLckdIIWD2egKaBln19Y1hObVUpU5kAeMZkLk2NKkBOGDesvqnwEdhO1vdkUH7XU14ofajm2M_95HbgYXbm0TV7s0pHLBjqLnZtLPXiN-AISzVOjrz31U00DJ16r_KmpcmCEr4BlwncN2jxA0vRQS7KUOlQ0i3MQ7UQTtYq', '550e8400-e29b-41d4-a716-446655440002'),
('550e8400-e29b-41d4-a716-446655440103', 'Cooper', 'Dog', 'Husky', '4m', '1.5 mi', 'Male', '20 lbs', 'Excellent', 'Cooper is an energetic husky pup ready for adventure.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAX4p2xfV4D3zz6cXhqr3Jif3yDz39fPHoYEZ7t2hVD2VMUpe5gB-reqOKFbAnGXQ0i6cV3I_AKMY_qSD79KvZ97roJ_X7-CihTzyR5T6_MqHepydA0d0toLM2qldmoYhh6PJhbLAUScXNaHimU_iymbBt2WiaHkTKF2DEc7UYj8ZbmYI5CxF_y-TmOhzQOdoLFeSbKnHrJwt1MWHW5C5WkdFb0rUgYXTNzHZ9ZFIcOyuvFhLoRZqjHW4VUUE2F-kjuiTurHFmDJphc', '550e8400-e29b-41d4-a716-446655440003'),
('550e8400-e29b-41d4-a716-446655440104', 'Bella', 'Cat', 'Calico Cat', '1y', '2.0 mi', 'Female', '8 lbs', 'Excellent', 'Bella is a calm and observant cat.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvUox1w4UtVuDhy17I2hGGIG7ipeZLTCmfoBrKsEjIllhKeBT0zq_zd6BzNkc9Sx5PTQAI-6UMiM1O9NhRrEvk6xyntbdq1orwrha2lBZagIXgmt_OO2wjSyI8H2M4_9Z_7eJL66lqgZug6NgrQvIKoO9vxv2rsSvI2c2UYBVEVvic_MS1y2ZN5K66xSLSBi2JVGNadFXaeOl10APJmMwJodxHP7yHVwyodeN8PD6KSCsHd7mPIr6HgKtXRf1ZLUMC9YjvP593Xe7o', '550e8400-e29b-41d4-a716-446655440004'),
('550e8400-e29b-41d4-a716-446655440105', 'Max', 'Dog', 'Corgi', '3y', '4.1 mi', 'Male', '25 lbs', 'Good', 'Max loves running in the park and chasing balls.', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqNOEo4C68J4dhjtPcHxddzhd2QM7iHQHHdb-7wtDuHSa3ZRVHHhbOkRrKDsK9FmtvGUGc8MFSu8w85--RyaIk3XF8hSc_2rHH5MAWw3BBawzmCATCpuF_wpzDKC5LsFeC18uhObgOk4Y3NO44khnJZn47k86prkBFmx6rmVE9Q3reICKcn1ztK-0yfiV4jxSTlDIFVwtclMelgKQq913lKtlT_ThPdZCzPlDIJxZvf2dxtPsDxS2SXKuSjXjI_OncktOomrBk0Xwp', '550e8400-e29b-41d4-a716-446655440005')
ON CONFLICT (id) DO NOTHING;

-- Insert pet traits
INSERT INTO pet_traits (pet_id, trait) VALUES
('550e8400-e29b-41d4-a716-446655440101', 'Friendly'),
('550e8400-e29b-41d4-a716-446655440101', 'Vaccinated'),
('550e8400-e29b-41d4-a716-446655440101', 'Good with Kids'),
('550e8400-e29b-41d4-a716-446655440101', 'House Trained'),
('550e8400-e29b-41d4-a716-446655440102', 'Playful'),
('550e8400-e29b-41d4-a716-446655440102', 'Puppy'),
('550e8400-e29b-41d4-a716-446655440103', 'High Energy'),
('550e8400-e29b-41d4-a716-446655440103', 'Vocal'),
('550e8400-e29b-41d4-a716-446655440104', 'Calm'),
('550e8400-e29b-41d4-a716-446655440104', 'Indoor'),
('550e8400-e29b-41d4-a716-446655440105', 'Funny'),
('550e8400-e29b-41d4-a716-446655440105', 'Active')
ON CONFLICT (pet_id, trait) DO NOTHING;

-- Insert sample user
INSERT INTO users (id, email, full_name, phone, address) VALUES
('550e8400-e29b-41d4-a716-446655440201', 'user@example.com', 'John Doe', '+1 (555) 123-4567', '123 Main St, San Francisco, CA 94102')
ON CONFLICT (id) DO NOTHING;

-- Insert sample messages
INSERT INTO messages (id, user_id, sender, avatar, preview, type, is_official, unread) VALUES
('550e8400-e29b-41d4-a716-446655440301', '550e8400-e29b-41d4-a716-446655440201', 'Platform Admin', 'admin_panel_settings', 'Updates regarding Luna''s status: Veterinary check-up completed successfully.', 'default', true, true),
('550e8400-e29b-41d4-a716-446655440302', '550e8400-e29b-41d4-a716-446655440201', 'Adoption Support', 'support_agent', 'Your document verification for the home visit is now in progress.', 'default', true, true),
('550e8400-e29b-41d4-a716-446655440303', '550e8400-e29b-41d4-a716-446655440201', 'Sunshine Animal Shelter', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkFdxwmeSSFuMgxP3YtW9VCShNlMqZAzDkn__PxA9_UgSRr8GDWsRBPQmS6ASDbpdhfeTFq_1EXL0wYykKMPcsJoIDDsTFobZ6U7TdxbsoFiDNsknUjPycs73RfJG8Dd9YNz7QnuduOXnmYN0bMjH7pUeU51cUUSmEWocQzRCnyEYEkAlO_KpyTThtCcJ46lfW7j_q2oFqRiiuXfABStySMVp7rtCOQN_bhS-vHxax8OzeFL1cMXb4CJ6VMYJcjdS0NPDigQl6ByUL', 'When would you like to schedule an official visit to meet Buddy?', 'default', false, true),
('550e8400-e29b-41d4-a716-446655440304', '550e8400-e29b-41d4-a716-446655440201', 'Compliance Team', 'gavel', 'Policy Update: Please review the latest adoption agreement guidelines.', 'default', true, false),
('550e8400-e29b-41d4-a716-446655440305', '550e8400-e29b-41d4-a716-446655440201', 'Rescue Haven Admin', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcYrIxJ_59svu_XdPFWVenw-_QEQzyptCcGp-gJ4jSIudy7njV326K_6er-MmTKTzrEvWCew66RoffEY0JuZ_Drap9ziOggXReADdCaJ_lGzrDoDTqUWkC-xzVMdVy-oLf4FsGCP1Ta7I-VEZT2L13c8MEagYVQT36L6teEK7-5cZ-HCKIVRqKDQixBr7PFwt7B00OyhUMtSJ6YkG7s4ZhHkz4GdmO5GY86MO45_nbk2PrVJ_Dp2XEAcs1CnWv9oEcp7Ik2-DAFz1r', 'The scheduled site visit for Sunday at 10 AM is confirmed.', 'visit', false, false)
ON CONFLICT (id) DO NOTHING;
