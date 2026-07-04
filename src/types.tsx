export interface MemoryImage {
  id: string;
  url: string;
  caption: string;
  altText?: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  icon?: string;
  date?: string;
}

export interface AppConfig {
  partnerName: string;
  headerTitle: string;
  relationshipStartDate: string; // ISO String
  arabicLine: string;
  letterContent: string;
  memoryImages: MemoryImage[];
  milestones: Milestone[];
  musicUrl: string;
  musicEnabled: boolean;
}

export const DEFAULT_CONFIG: AppConfig = {
  partnerName: "Sarah",
  headerTitle: "Story for Sarah",
  relationshipStartDate: "2021-08-14T19:00:00",
  arabicLine: "من أول يوم شوفتك...",
  letterContent:
    "Sarah, words can't describe how much you mean to me. Every moment with you feels like a dream I never want to wake up from. You are my home, my heart, and my greatest adventure. This story is just beginning, and I want you by my side for every single chapter. I'll always be here to hold your hand...",
  musicUrl:
    "https://serv100.albumaty.com/dl/mem/mohamed-hamaki/albums/mn-alby-bghny/12.Mn_Alby_Baghany.mp3", // Neutral default safe MP3
  musicEnabled: false,
  memoryImages: [
    {
      id: "img1",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3JnAGIxhtzUVc2ThKkKSGKRk2l9Rpas4Q5t_jZYq4zxoGcehA8_qfy0EBNLPeABf49PkSDttKKe4WODBgj48Ir7n0LXJRSirBPbxTTeAtW2AOeV4KlQ4nuleg_hHj2iVeR3wQXS6wvsJdEz5z_eZ_oXPpdNEJVpTqITDgLkYu7rmZFtTMJsuTea_qS1Iw6kUlLGYMyE03U07HCcybjcGk64l8Lt5sdVWsmM7YdRh5_tv8hY7hbBazaizC0nNDXyhvn4jxsQnjDfop",
      caption: "That smile...",
      altText:
        "A nostalgic, soft-focus photo of a smiling woman with long dark hair, standing in a field of wildflowers at sunset.",
    },
    {
      id: "img2",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDguYY-22f57sAOhnQcdQ4G5408FE3gOwqdnRf8iTC7NPuWAeZ_uZv-vMulU2_UUVhCA2N9EGRiugHJOeMpGCIMi8SUEFsDQreP0_jVLxlI-H-utOUKH_i6F4D5M_n727N5ihnb4zJBruN3B23RS3y5Wx2GG9iUfYgZ8qKqtZATekAqiImVq1y6sbA59_abQOGzhtjgiTAKCmsSjt3hZrXn4zh5XKzPuLTlPIxXLZGRMS28ujg2bd7rsBFY9RFU6ImtVKlmGVNdiwcj",
      caption: "Holding hands",
      altText:
        "Close up of two hands gently holding each other against a dark cosmic background with soft nebula glows.",
    },
    {
      id: "img3",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWjcaDjMoxR_y1iV1QnhKfbyXh7XBi4ihFuDP1wx5jb39r20YkUC7jZQ1EeoHlQDIO_h1Pr9UoR--VGqZtT5lLwqX-4OFe_Glmx-lzOC65Wu6ZyI5AZGMuIY1yPsKzjuMRineH7aS1kmFBD4LlBx97Jlbs-3tL64epqDEZtE5GS_LGKe8mHII7r_FLNEKHeWKrV2iUtUjpmpOvXwyD9iRP0RpKnAJRwARa3IoG31BFZHdxAH96Bt_UDYfMWFZD4HGXM4V6A-uCFURB",
      caption: "Morning coffee",
      altText:
        "A cozy scene showing a morning coffee date with two steaming lattes on a rustic wooden table.",
    },
    {
      id: "img4",
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBN47evFB_-mdm9w8QdDDTrCv9cfSQdercXR4CKnkK_XwVGoW37TbjwLbycKCBui99Z5oZW2e0rJJW_2sENvce5VdVPPrCLf2P_lpGnONIKrzH5mfHTiqdWROm2gwiEcnsd0u2uPlN6egzjdCA-xLvO14IgHyzPcHhPreCP3Gn25ffLBZek1eDp4-qqGlKvP_xj2gv9YO9B0Gn3-wH-QL2v06yb8UjEtYl7xacSOqmEN39ah7OxqtdF_6au7jHj2NJvf8SX1AKD7xuC",
      caption: "Under the stars",
      altText:
        "A magical night scene with a couple silhouetted against a massive, glowing moon in a clear starry sky.",
    },
  ],
  milestones: [
    {
      id: "m1",
      title: "FIRST CHAT",
      description: "A simple 'Hi' that changed everything.",
      date: "Aug 2021",
    },
    {
      id: "m2",
      title: "FIRST CALL",
      description: "Talking for hours until the sun came up.",
      date: "Sep 2021",
    },
    {
      id: "m3",
      title: "FIRST DATE",
      description: "The butterflies wouldn't stop.",
      date: "Oct 2021",
    },
    {
      id: "m4",
      title: "FIRST GIFT",
      description: "A small token of my heart.",
      date: "Dec 2021",
    },
    {
      id: "m5",
      title: "TODAY ❤️",
      description: "And many more to come...",
      date: "Now",
    },
  ],
};
