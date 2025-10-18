'use client';

import { useState } from 'react';
import Map, { Marker, Popup } from 'react-map-gl';
import { Button } from '@/components/shared/ui/button';
import { contactData } from '@/constants/contact';
import 'mapbox-gl/dist/mapbox-gl.css';

// Set your Mapbox ac || 'pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGV4YW1wbGUifQ.example';

export function ContactSection() {
  const [activeOffice, setActiveOffice] = useState(contactData.offices[0]);
  const [selectedOffice, setSelectedOffice] = useState<string | null>(null);

  const handleOfficeClick = (office: (typeof contactData.offices)[0]) => {
    setActiveOffice(office);
  };

  return (
    <section className='py-20 w-full'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-4.5'>
          {/* Left Column - Contact Information */}
          <div className='bg-gray-50 p-8 rounded-3xl lg:col-span-5'>
            <div className='mb-8'> 
              <span className='text-xs font-medium !text-dark-gray tracking-wider'>
                Get in touch
              </span>
              <h2 className='text-4xl lg:text-6xl leading-tight mt-4'>
                Contacts
              </h2>
              <p className='text-base !text-dark-gray mt-6 max-w-xs pr-6'>
                This refreshed content emphasizes speed, reliability, and global
              </p>
            </div>

            {/* Contact Form Button */}
            <Button variant='primary' className='mb-12'>
              Contact form
            </Button>

            {/* Office Addresses */}
            <div className='space-y-8'>
              {contactData.offices.map((office) => (
                <div
                  key={office.id}
                  className='cursor-pointer transition-all duration-300'
                  onClick={() => handleOfficeClick(office)}
                >
                  <span className='text-xs font-medium !text-dark-gray tracking-wider uppercase'>
                    {office.name}
                  </span>
                  <p className='text-4xl !text-primary mt-2 font-medium max-w-md'>
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Map */}
          <div className='relative rounded-3xl overflow-hidden lg:col-span-7'>
            <Map
              mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}
              initialViewState={{
                longitude: activeOffice.coordinates[0],
                latitude: activeOffice.coordinates[1],
                zoom: 10,
              }}
              style={{ width: '100%', height: '100%' }}
              mapStyle='mapbox://styles/mapbox/dark-v11'
            >
              {contactData.offices.map((office) => (
                <Marker
                  key={office.id}
                  longitude={office.coordinates[0]}
                  latitude={office.coordinates[1]}
                >
                  <div
                    className='w-6 h-6 rounded-full border-2 border-white shadow-lg cursor-pointer'
                    style={{
                      backgroundColor:
                        office.id === activeOffice.id ? '#3A4FEE' : '#909090',
                    }}
                    onClick={() => setSelectedOffice(office.id)}
                  />
                </Marker>
              ))}

              {selectedOffice && (
                <Popup
                  longitude={
                    contactData.offices.find((o) => o.id === selectedOffice)
                      ?.coordinates[0] || 0
                  }
                  latitude={
                    contactData.offices.find((o) => o.id === selectedOffice)
                      ?.coordinates[1] || 0
                  }
                  onClose={() => setSelectedOffice(null)}
                  closeButton={true}
                  closeOnClick={false}
                >
                  <div className='p-2'>
                    <strong>
                      {
                        contactData.offices.find((o) => o.id === selectedOffice)
                          ?.name
                      }
                    </strong>
                    <br />
                    {
                      contactData.offices.find((o) => o.id === selectedOffice)
                        ?.address
                    }
                  </div>
                </Popup>
              )}
            </Map>
          </div>
        </div>
    </section>
  );
}
