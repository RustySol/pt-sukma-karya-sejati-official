import type { TrainingPhotoKey } from "@/lib/training-photos";

export interface EnquiryFormContent {
  heading: string;
  fields: {
    audienceLabel: string;
    audienceOptions: {
      employer: string;
      jobSeeker: string;
      other: string;
    };
    nameLabel: string;
    nameRequiredError: string;
    countryLabel: string;
    countryHintEmployer: string;
    countryHintJobSeeker: string;
    workLabel: string;
    messageLabel: string;
  };
  submitLabel: string;
  helpText: string;
  template: {
    greeting: string;
    audiencePrefix: string;
    namePrefix: string;
    countryPrefix: string;
    workPrefix: string;
    messagePrefix: string;
  };
}

export interface SiteContent {
  lang: "en" | "id";
  siteName: string;
  tagline: string;
  nav: {
    home: string;
    employers: string;
    jobseekers: string;
    about: string;
    offices: string;
    articles: string;
    contact: string;
    menu: string;
    language: string;
  };
  cta: {
    whatsapp: string;
    employers: string;
    jobseekers: string;
  };
  footer: {
    licence: string;
    check: string;
    rights: string;
    officePhoneLabel: string;
    headOfficeLabel: string;
  };
  skip: string;
  whatsappMessages: {
    general: string;
    employer: string;
    jobSeeker: string;
    articleTemplate: string;
  };
  shared: {
    sectors: readonly string[];
    countriesHeading: string;
    countriesNote: string;
    officePhoneLine: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    hero: {
      h1: string;
      sub: string;
      licenceLinePrefix: string;
      licenceStatus: string;
    };
    twoPaths: {
      heading: string;
      employersTitle: string;
      employersBody: string;
      jobSeekersTitle: string;
      jobSeekersBody: string;
    };
    about: {
      heading: string;
      body: string;
      moreLink: string;
    };
    sectors: {
      heading: string;
      intro: string;
    };
    trainingPictures: {
      heading: string;
    };
    articlesTeaser: {
      heading: string;
    };
    closingCta: {
      heading: string;
      text: string;
    };
  };
  employers: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: string;
    includeHeading: string;
    includeItems: readonly string[];
    replyNote: string;
    sectorsHeading: string;
    preparationHeading: string;
    preparationBody: string;
    licenceHeading: string;
    licenceBody: string;
  };
  jobSeekers: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: string;
    checkHeading: string;
    checkBody: string;
    checkLinkLabel: string;
    workTypesHeading: string;
    tellUsHeading: string;
    tellUsItems: readonly string[];
    cautionLine: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    paragraphs: readonly string[];
    visionHeading: string;
    visionBody: string;
    missionHeading: string;
    missionBody: string;
    licenceHeading: string;
    licenceRows: {
      companyLabel: string;
      typeLabel: string;
      typeValue: string;
      sip3miLabel: string;
      issuedLabel: string;
      statusLabel: string;
      statusValue: string;
      establishedLabel: string;
      headOfficeLabel: string;
    };
    siskop2miLinkLabel: string;
    headOfficeCaption: string;
  };
  office: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    headOfficeHeading: string;
    officePhoneLine: string;
    mapsLinkLabel: string;
  };
  articles: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: string;
    emptyState: string;
    readArticle: string;
    publishedLabel: string;
    updatedLabel: string;
    backToArticles: string;
    endCta: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    intro: string;
    headOfficeHeading: string;
    officePhoneLine: string;
  };
  enquiryForm: EnquiryFormContent;
  alt: {
    logo: string;
    headOffice: string;
    training: Record<TrainingPhotoKey, string>;
  };
}
