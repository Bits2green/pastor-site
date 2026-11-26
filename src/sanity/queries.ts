import groq from 'groq'

export const queries = {
  home: groq`*[_type == "siteSettings"][0]{
    siteTitle,
    logo,
    tagline,
    heroFeatured->{
      _type,
      title,
      slug,
      coverImage,
      description,
      _type == "sermon" => { videoUrl, audioUrl },
      _type == "book" => { purchaseUrl, freeDownloadUrl },
      _type == "course" => { enrollmentUrl, isFree },
      _type == "readingPlan" => { downloadUrl, durationDays },
    },
    heroCTAs,
    impactStats,
    impactBackgroundImage,
    donateCTA,
    donateUrl,
    missionStatement,
    socialLinks,
    footerColumns,
    newsletterForm,
  }`,

  sermons: groq`*[_type == "sermon"] | order(date desc, order asc) {
    _id, title, slug, date, speaker, series, scripture, coverImage, videoUrl, audioUrl, description, featured, order
  }`,

  featuredSermons: groq`*[_type == "sermon" && featured == true] | order(order asc, date desc) {
    _id, title, slug, date, speaker, series, scripture, coverImage, videoUrl, audioUrl, description, order
  }`,

  sermonBySlug: groq`*[_type == "sermon" && slug.current == $slug][0] {
    _id, title, slug, date, speaker, series, scripture, coverImage, videoUrl, audioUrl, description, content, tags
  }`,

  events: groq`*[_type == "event" && startDate >= now()] | order(startDate asc, order asc) {
    _id, title, slug, startDate, endDate, location, isOnline, onlineUrl, coverImage, description, registrationUrl, featured, order
  }`,

  featuredEvents: groq`*[_type == "event" && featured == true && startDate >= now()] | order(order asc, startDate asc) {
    _id, title, slug, startDate, endDate, location, isOnline, onlineUrl, coverImage, description, registrationUrl, order
  }`,

  books: groq`*[_type == "book"] | order(order asc, publishedDate desc) {
    _id, title, slug, subtitle, coverImage, description, purchaseUrl, freeDownloadUrl, isbn, pageCount, publishedDate, featured, order
  }`,

  featuredBooks: groq`*[_type == "book" && featured == true] | order(order asc) {
    _id, title, slug, subtitle, coverImage, description, purchaseUrl, freeDownloadUrl, featured, order
  }`,

  videos: groq`*[_type == "video"] | order(publishedAt desc, order asc) {
    _id, title, slug, youtubeId, thumbnail, description, publishedAt, duration, series, featured, order
  }`,

  featuredVideos: groq`*[_type == "video" && featured == true] | order(order asc, publishedAt desc) {
    _id, title, slug, youtubeId, thumbnail, description, publishedAt, duration, series, featured, order
  }`,

  readingPlans: groq`*[_type == "readingPlan"] | order(order asc) {
    _id, title, slug, coverImage, description, durationDays, scripturePassages, downloadUrl, featured, order
  }`,

  featuredReadingPlans: groq`*[_type == "readingPlan" && featured == true] | order(order asc) {
    _id, title, slug, coverImage, description, durationDays, downloadUrl, featured, order
  }`,

  courses: groq`*[_type == "course"] | order(order asc) {
    _id, title, slug, subtitle, coverImage, description, lessonsCount, duration, enrollmentUrl, isFree, featured, order
  }`,

  featuredCourses: groq`*[_type == "course" && featured == true] | order(order asc) {
    _id, title, slug, subtitle, coverImage, description, lessonsCount, duration, enrollmentUrl, isFree, featured, order
  }`,

  pageBySlug: groq`*[_type == "page" && slug.current == $slug][0] {
    _id, title, slug, content, seoTitle, seoDescription
  }`,

  navPages: groq`*[_type == "page" && showInNav == true] | order(navOrder asc) {
    _id, title, slug
  }`,
}