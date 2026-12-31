export const wordpressThemes = [
  {
    "id": "alpharetta-christmas-lights-custom",
    "title": "Alpharetta Christmas Lights Custom",
    "version": "3.3.0"
  },
  {
    "id": "athens-christmas-lights-custom",
    "title": "Athens Christmas Light Installation Custom",
    "version": "1.4.3"
  },
  {
    "id": "atlanta-lighting-geo",
    "title": "Atlanta Lighting — Geo",
    "version": "1.2.1"
  },
  {
    "id": "atlanta-lights-quora-theme",
    "title": "Atlanta Lights Community",
    "version": "1.2.2"
  },
  {
    "id": "atlanta-lumina",
    "title": "Atlanta Lumina",
    "version": "1.2.2"
  },
  {
    "id": "atlanta-premier-christmas-lights-custom",
    "title": "Atlanta Premier Christmas Lights Custom",
    "version": "3.8.1"
  },
  {
    "id": "braselton-christmas-lights-custom",
    "title": "Braselton Christmas Lights Custom",
    "version": "1.5.4"
  },
  {
    "id": "buckhead-christmas-lights-custom",
    "title": "Buckhead Christmas Lights Custom",
    "version": "2.8.4"
  },
  {
    "id": "canton-christmas-lights-custom",
    "title": "Canton Christmas Lights Custom",
    "version": "1.7.1"
  },
  {
    "id": "chattahoochee-luxury-christmas",
    "title": "Chattahoochee Luxury Christmas",
    "version": "2.1.0"
  },
  {
    "id": "christmas-light-installers-atlanta-theme",
    "title": "Christmas Light Installers Atlanta Theme",
    "version": "1.5.0"
  },
  {
    "id": "cobb-county-christmas-lights-custom",
    "title": "Cobb County Christmas Lights Custom",
    "version": "3.13.1"
  },
  {
    "id": "cumming-christmas-lights-custom",
    "title": "Cumming Christmas Lights Custom",
    "version": "4.2.4"
  },
  {
    "id": "dacula-christmas-lights-custom",
    "title": "Dacula Christmas Lights Custom",
    "version": "1.3.7"
  },
  {
    "id": "decatur-christmas-lights-custom",
    "title": "Decatur Christmas Lights Custom",
    "version": "3.4.0"
  },
  {
    "id": "duluth-christmas-lights-custom",
    "title": "Duluth Christmas Lights Custom",
    "version": "3.0.1"
  },
  {
    "id": "evergreen-christmas-light-installation-custom-v180",
    "title": "Evergreen Christmas Light Installation - Reference Design v2.0.16",
    "version": "2.0.16"
  },
  {
    "id": "flowery-branch-christmas-lights-custom",
    "title": "Flowery Branch Christmas Lights",
    "version": "1.1.3"
  },
  {
    "id": "fulton-county-christmas-lights-custom",
    "title": "Fulton County Christmas Lights Custom",
    "version": "1.8.0"
  },
  {
    "id": "gainesville-christmas-lights-custom",
    "title": "Gainesville Christmas Light Installation",
    "version": "1.2.3"
  },
  {
    "id": "holiday-haven-modern-theme",
    "title": "Holiday Haven Modern",
    "version": "2.4.9"
  },
  {
    "id": "holiday-illumination-geo",
    "title": "Holiday Illumination",
    "version": "1.21.0"
  },
  {
    "id": "holiday-shine-standalone-clone",
    "title": "Holiday Shine X",
    "version": "2.19.0"
  },
  {
    "id": "holidaylightsatlantaga",
    "title": "Holidaylightsatlantaga",
    "version": "3.12.2"
  },
  {
    "id": "kennesaw-christmas-lights-custom",
    "title": "Kennesaw Christmas Lights Custom",
    "version": "1.1.2"
  },
  {
    "id": "lake-lanier-christmas-lights-custom",
    "title": "Lake Lanier Christmas Lights Custom",
    "version": "3.1.2"
  },
  {
    "id": "marietta-christmas-lights-custom",
    "title": "Marietta Christmas Lights Custom",
    "version": "1.1.3"
  },
  {
    "id": "milton-christmas-lights-custom",
    "title": "Milton Christmas Lights Custom",
    "version": "1.2.2"
  },
  {
    "id": "permanent-lighting-atlanta",
    "title": "Permanent Lighting Atlanta",
    "version": "1.3.0"
  },
  {
    "id": "roswell-christmas-lights-custom",
    "title": "Roswell Christmas Lights Custom",
    "version": "1.3.6"
  },
  {
    "id": "smyrna-christmas-lights-custom",
    "title": "Smyrna Christmas Lights Custom",
    "version": "1.1.5"
  },
  {
    "id": "suwanee-christmas-lights-custom",
    "title": "Suwanee Christmas Lights Custom",
    "version": "3.1.5"
  },
  {
    "id": "universal-service-business",
    "title": "Universal Service Business",
    "version": "3.6.1"
  },
  {
    "id": "woodstock-christmas-lights-custom",
    "title": "Woodstock Christmas Lights Custom",
    "version": "2.11.7"
  }
] as const

export function filterWordPressThemes(query: string) {
  const q=query.trim().toLowerCase()
  return wordpressThemes.filter(t=>!q || (t.title+' '+t.version).toLowerCase().includes(q))
}

export const wordpressSourceRepository = 'https://github.com/automatedhackscom/geovanne-navalta-wordpress-theme-source-samples'
export const publishedWordPressThemes = wordpressThemes.filter(t => t.id === 'atlanta-lumina' || t.id === 'atlanta-lights-quora-theme' || t.id === 'christmas-light-installers-atlanta-theme')
export function wordpressSourceLink(id: typeof wordpressThemes[number]['id']) {
  if (id === 'atlanta-lights-quora-theme') return 'https://github.com/automatedhackscom/geovanne-navalta-atlanta-lights-community'
  return (id === 'atlanta-lumina' || id === 'christmas-light-installers-atlanta-theme') ? wordpressSourceRepository + '/tree/main/themes/' + id : undefined
}
