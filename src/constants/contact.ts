export interface OfficeLocation {
  id: string;
  name: string;
  address: string;
  coordinates: [number, number]; // [longitude, latitude]
}

export interface ContactData {
  offices: OfficeLocation[];
}

export const contactData: ContactData = {
  offices: [
    {
      id: 'main-office',
      name: 'MAIN OFFICE',
      address: 'Bleichstrasse 33, Offenbach am Main, Hesse, Germany',
      coordinates: [8.7667, 50.1000] // Offenbach am Main coordinates
    },
    {
      id: 'construction-office',
      name: 'CONSTRUCTION OFFICE',
      address: 'Haidkoppelweg 56 - Reinbek, Schleswig, Germany',
      coordinates: [10.2500, 53.5167] // Reinbek coordinates
    }
  ]
};
