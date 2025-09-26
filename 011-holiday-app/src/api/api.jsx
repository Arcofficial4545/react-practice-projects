import axios from 'axios'
 
const api = axios.create(
    {
        baseURL: "https://openholidaysapi.org"
    }
)


export const  fetchCountries = async () => {
  const { data } = await api.get("/Countries", {
    params: { languageIsoCode: "en" },
  });
  return data;
}


export  const fetchPublicHolidays = async (countryIsoCode, year) => {
 const { data } = await api.get("/PublicHolidays", {
    params: {
      countryIsoCode,
      languageIsoCode: "en",
      validFrom: `${year}-01-01`,
      validTo: `${year}-12-31`,
    },
  });
  return data;
}


