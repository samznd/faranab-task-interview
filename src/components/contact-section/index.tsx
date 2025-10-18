'use client';

import { useState, useEffect, useRef } from 'react';
import Map, { Marker, Popup } from 'react-map-gl';
import { Button } from '@/components/shared/ui/button';
import { contactData } from '@/constants/contact';
import 'mapbox-gl/dist/mapbox-gl.css';
import { BlueMarker, Messages } from '../icons';

// Set your Mapbox ac || 'pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjbGV4YW1wbGUifQ.example';

export function ContactSection() {
  const [activeOffice, setActiveOffice] = useState(contactData.offices[0]);
  const [selectedOffice, setSelectedOffice] = useState<string | null>(activeOffice.id);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);

  const handleOfficeClick = (office: (typeof contactData.offices)[0]) => {
    setActiveOffice(office);
    setSelectedOffice(office.id);
  };

  // Handle map resize on window resize
  useEffect(() => {
    const handleResize = () => {
      if (mapRef.current) {
        mapRef.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className='w-full'>
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-4.5'>
        {/* Left Column - Contact Information */}
        <div className='bg-anti-flash p-8 rounded-3xl lg:col-span-5'>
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
        <div className='relative rounded-3xl overflow-hidden lg:col-span-7 h-full w-full'>
          <Map
            key={activeOffice.id}
            ref={mapRef}
            mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}
            initialViewState={{
              longitude: activeOffice.coordinates[0],
              latitude: activeOffice.coordinates[1],
              zoom: 10,
            }}
            style={{ width: '100%', height: '100%', minHeight: '400px' }}
            mapStyle='mapbox://styles/mapbox/dark-v11'
            attributionControl={false}
            onLoad={() => {
              if (mapRef.current) {
                mapRef.current.resize();
              }
            }}
          >
            {contactData.offices.map((office) => (
              <Marker
                key={office.id}
                longitude={office.coordinates[0]}
                latitude={office.coordinates[1]}
              >
                <BlueMarker onClick={() => handleOfficeClick(office)} />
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
                closeButton={false}
                closeOnClick={false}
                closeOnMove={false}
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

      <div className='py-32 flex flex-col justify-center items-center'>
        <div className='flex items-center gap-6'>
          <div className='aspect-square p-4 bg-primary rounded-3xl'>
            <Messages />
          </div>
          <div>
            <p className='sequel-sans-roman-head text-base'>
              Want to work with Fago Team?
            </p>
            <p className='sequel-sans-roman-head text-4xl'>
            Contact with Us for your Next Project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
