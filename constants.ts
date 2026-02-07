import { Pet, Message } from './types';

export const PETS: Pet[] = [
  {
    id: 'buddy',
    name: 'Buddy',
    category: 'Dog',
    breed: 'Golden Retriever',
    age: '2 Years',
    distance: '2.5 miles',
    gender: 'Male',
    weight: '65 lbs',
    health: 'Excellent',
    description: "Buddy is a high-energy, loving Golden Retriever who was rescued from a local community center. He's a true people-pleaser and gets along wonderfully with other dogs and children.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgPNH1JicHjphSaeUm7y9985fnhFEcrMgregfBwT_YOMxfFZj9dfGMkqIysBZRjSUzTE0fzYp36Rz_Nas1qK0a0ZGebcfN0T1qChuljUprn-hqkx1CuOJ87qElQ7G1OQ4Qf0LL8O4R5cuMy0tKBth2wrhzZDZiqftdI3uzU6O0nYiGBUvsBomImt8RRzCtRdqOTD3CZXm4E3zojAcLctwk2avGcYxDtSYWg60n1VrfJfIh0OSWqwR3pbOkCKa3G6kSp0C2PDEOd9BG',
    shelter: {
      name: 'Safe Haven Shelter',
      location: 'San Francisco, CA',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpA_JqNJA-j3c1khmJQYzfyWA8NleUsAE5tJClHfBhVOHIr5kJQoXJ8ctyuRy2oblCi82XvkU6DwMFdmPKnztYLRHVU9oIkOsLX45C7v-ddzZ_dLJZ9Oxxuy9M8VGGe2a7nPBteBh8uEWPzhKvrFffD1-eInCGNUcbPIK3rwRGUKvwT8GoCTMQLre_MSLGL6YTF3FRHJn3w1w5ZEtZZ5MRiC1U81-eryKlzmxr-YUrjh7TOQ5fhfkwDFOf0w1-WUS0ZDJ70dwGHd0E'
    },
    traits: ['Friendly', 'Vaccinated', 'Good with Kids', 'House Trained']
  },
  {
    id: 'luna',
    name: 'Luna',
    category: 'Dog',
    breed: 'Golden Retriever',
    age: '2y',
    distance: '3.2 mi',
    gender: 'Female',
    weight: '12 lbs',
    health: 'Good',
    description: "Luna is a playful puppy looking for a warm home.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDji3kOSXcgc0DtR5_ooq69Jali8y78pkUjPHRbffN3lhjjJ03rqTy_mqKa-bJeYdbNNhsJsw8A7s4f3b-ptWT4izq7uB8B3lpsHChTcqLckdIIWD2egKaBln19Y1hObVUpU5kAeMZkLk2NKkBOGDesvqnwEdhO1vdkUH7XU14ofajm2M_95HbgYXbm0TV7s0pHLBjqLnZtLPXiN-AISzVOjrz31U00DJ16r_KmpcmCEr4BlwncN2jxA0vRQS7KUOlQ0i3MQ7UQTtYq',
    shelter: { name: 'Paws Haven', location: 'San Jose, CA', avatar: '' },
    traits: ['Playful', 'Puppy']
  },
  {
    id: 'cooper',
    name: 'Cooper',
    category: 'Dog',
    breed: 'Husky',
    age: '4m',
    distance: '1.5 mi',
    gender: 'Male',
    weight: '20 lbs',
    health: 'Excellent',
    description: "Cooper is an energetic husky pup ready for adventure.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAX4p2xfV4D3zz6cXhqr3Jif3yDz39fPHoYEZ7t2hVD2VMUpe5gB-reqOKFbAnGXQ0i6cV3I_AKMY_qSD79KvZ97roJ_X7-CihTzyR5T6_MqHepydA0d0toLM2qldmoYhh6PJhbLAUScXNaHimU_iymbBt2WiaHkTKF2DEc7UYj8ZbmYI5CxF_y-TmOhzQOdoLFeSbKnHrJwt1MWHW5C5WkdFb0rUgYXTNzHZ9ZFIcOyuvFhLoRZqjHW4VUUE2F-kjuiTurHFmDJphc',
    shelter: { name: 'Husky Rescue', location: 'Fremont, CA', avatar: '' },
    traits: ['High Energy', 'Vocal']
  },
  {
    id: 'bella',
    name: 'Bella',
    category: 'Cat',
    breed: 'Calico Cat',
    age: '1y',
    distance: '2.0 mi',
    gender: 'Female',
    weight: '8 lbs',
    health: 'Excellent',
    description: "Bella is a calm and observant cat.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvUox1w4UtVuDhy17I2hGGIG7ipeZLTCmfoBrKsEjIllhKeBT0zq_zd6BzNkc9Sx5PTQAI-6UMiM1O9NhRrEvk6xyntbdq1orwrha2lBZagIXgmt_OO2wjSyI8H2M4_9Z_7eJL66lqgZug6NgrQvIKoO9vxv2rsSvI2c2UYBVEVvic_MS1y2ZN5K66xSLSBi2JVGNadFXaeOl10APJmMwJodxHP7yHVwyodeN8PD6KSCsHd7mPIr6HgKtXRf1ZLUMC9YjvP593Xe7o',
    shelter: { name: 'Kitty Corner', location: 'Oakland, CA', avatar: '' },
    traits: ['Calm', 'Indoor']
  },
  {
    id: 'max',
    name: 'Max',
    category: 'Dog',
    breed: 'Corgi',
    age: '3y',
    distance: '4.1 mi',
    gender: 'Male',
    weight: '25 lbs',
    health: 'Good',
    description: "Max loves running in the park and chasing balls.",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqNOEo4C68J4dhjtPcHxddzhd2QM7iHQHHdb-7wtDuHSa3ZRVHHhbOkRrKDsK9FmtvGUGc8MFSu8w85--RyaIk3XF8hSc_2rHH5MAWw3BBawzmCATCpuF_wpzDKC5LsFeC18uhObgOk4Y3NO44khnJZn47k86prkBFmx6rmVE9Q3reICKcn1ztK-0yfiV4jxSTlDIFVwtclMelgKQq913lKtlT_ThPdZCzPlDIJxZvf2dxtPsDxS2SXKuSjXjI_OncktOomrBk0Xwp',
    shelter: { name: 'Small Dog Rescue', location: 'San Francisco, CA', avatar: '' },
    traits: ['Funny', 'Active']
  }
];

export const MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'Platform Admin',
    isOfficial: true,
    avatar: 'admin_panel_settings', 
    time: '2m ago',
    preview: "Updates regarding Luna's status: Veterinary check-up completed successfully.",
    type: 'default'
  },
  {
    id: '2',
    sender: 'Adoption Support',
    avatar: 'support_agent',
    time: '1h ago',
    preview: "Your document verification for the home visit is now in progress.",
    type: 'default'
  },
  {
    id: '3',
    sender: 'Sunshine Animal Shelter',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkFdxwmeSSFuMgxP3YtW9VCShNlMqZAzDkn__PxA9_UgSRr8GDWsRBPQmS6ASDbpdhfeTFq_1EXL0wYykKMPcsJoIDDsTFobZ6U7TdxbsoFiDNsknUjPycs73RfJG8Dd9YNz7QnuduOXnmYN0bMjH7pUeU51cUUSmEWocQzRCnyEYEkAlO_KpyTThtCcJ46lfW7j_q2oFqRiiuXfABStySMVp7rtCOQN_bhS-vHxax8OzeFL1cMXb4CJ6VMYJcjdS0NPDigQl6ByUL',
    time: '3h ago',
    preview: "When would you like to schedule an official visit to meet Buddy?",
    type: 'default'
  },
  {
    id: '4',
    sender: 'Compliance Team',
    avatar: 'gavel',
    time: '5h ago',
    preview: "Policy Update: Please review the latest adoption agreement guidelines.",
    type: 'default'
  },
  {
    id: '5',
    sender: 'Rescue Haven Admin',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcYrIxJ_59svu_XdPFWVenw-_QEQzyptCcGp-gJ4jSIudy7njV326K_6er-MmTKTzrEvWCew66RoffEY0JuZ_Drap9ziOggXReADdCaJ_lGzrDoDTqUWkC-xzVMdVy-oLf4FsGCP1Ta7I-VEZT2L13c8MEagYVQT36L6teEK7-5cZ-HCKIVRqKDQixBr7PFwt7B00OyhUMtSJ6YkG7s4ZhHkz4GdmO5GY86MO45_nbk2PrVJ_Dp2XEAcs1CnWv9oEcp7Ik2-DAFz1r',
    time: 'Yesterday',
    preview: "The scheduled site visit for Sunday at 10 AM is confirmed.",
    type: 'visit'
  }
];