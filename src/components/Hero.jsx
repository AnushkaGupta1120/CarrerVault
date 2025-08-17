import React, { useContext, useRef } from 'react';
import { AppContext } from '../context/AppContext';

// Mock assets for demonstration
const assets = {
  search_icon: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3e%3cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'/%3e%3c/svg%3e",
  location_icon: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3e%3cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'/%3e%3cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'/%3e%3c/svg%3e",
  // Company logos as SVGs
  microsoft_logo: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 23 23'%3e%3cpath fill='%23f25022' d='M1 1h10v10H1z'/%3e%3cpath fill='%237fba00' d='M12 1h10v10H12z'/%3e%3cpath fill='%2300a4ef' d='M1 12h10v10H1z'/%3e%3cpath fill='%23ffb900' d='M12 12h10v10H12z'/%3e%3c/svg%3e",
  walmart_logo: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3e%3cg fill='%23004c91'%3e%3cpath d='M50 15L55 35H75L60 47L65 67L50 55L35 67L40 47L25 35H45L50 15z'/%3e%3c/g%3e%3c/svg%3e",
  accenture_logo: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40'%3e%3ctext x='10' y='25' font-family='Arial,sans-serif' font-size='16' font-weight='bold' fill='%23a100ff'%3eaccenture%3c/text%3e%3c/svg%3e",
  amazon_logo: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40'%3e%3ctext x='10' y='25' font-family='Arial,sans-serif' font-size='16' font-weight='bold' fill='%23ff9900'%3eamazon%3c/text%3e%3cpath stroke='%23ff9900' stroke-width='2' fill='none' d='M15 30 Q50 35 85 30'/%3e%3c/svg%3e",
  adobe_logo: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40'%3e%3cpath fill='%23ff0000' d='M10 10L30 10L20 30z'/%3e%3cpath fill='%23ff0000' d='M35 10L55 10L45 30z'/%3e%3ctext x='60' y='25' font-family='Arial,sans-serif' font-size='12' font-weight='bold' fill='%23ff0000'%3eAdobe%3c/text%3e%3c/svg%3e",
  samsung_logo: "data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 40'%3e%3ctext x='10' y='25' font-family='Arial,sans-serif' font-size='14' font-weight='bold' fill='%231428a0'%3eSAMSUNG%3c/text%3e%3c/svg%3e"
};

const Hero = () => {
    const {setSearchFilter, setIsSearched} = useContext(AppContext)
    const titleRef = useRef(null)
    const locationRef = useRef(null)

    const onSearch = () => {
        setSearchFilter({
            title: titleRef.current.value,
            location: locationRef.current.value
        })
        setIsSearched(true)
        console.log({
            title: titleRef.current.value,
            location: locationRef.current.value
        });
    }

    return (
        <div style={{ 
            maxWidth: '1200px', 
            margin: '1.5rem auto', 
            padding: '0 1rem' 
        }}>
            <div style={{
                background: 'linear-gradient(135deg, #F0F9FF 0%, #1E40AF 100%)',
                border: '1px solid #3B82F6',
                borderRadius: '1rem',
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
                margin: '0 0.5rem',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Background blur effects */}
                <div style={{
                    position: 'absolute',
                    top: '2.5rem',
                    left: '2.5rem',
                    width: '8rem',
                    height: '8rem',
                    background: 'rgba(37, 99, 235, 0.08)',
                    borderRadius: '50%',
                    filter: 'blur(2rem)',
                    zIndex: '0'
                }}></div>
                <div style={{
                    position: 'absolute',
                    bottom: '2.5rem',
                    right: '2.5rem',
                    width: '10rem',
                    height: '10rem',
                    background: 'rgba(59, 130, 246, 0.08)',
                    borderRadius: '50%',
                    filter: 'blur(2rem)',
                    zIndex: '0'
                }}></div>
                
                <div style={{ position: 'relative', zIndex: '10' }}>
                    {/* Badge */}
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.5rem 0.75rem',
                        background: 'rgba(224, 242, 255, 0.9)',
                        border: '1px solid #285090ff',
                        borderRadius: '9999px',
                        color: '#031738ff',
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        marginBottom: '1rem',
                    }}>
                        <span style={{
                            width: '0.375rem',
                            height: '0.375rem',
                            background: '#041c42ff',
                            borderRadius: '50%',
                            marginRight: '0.5rem',
                            animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                        }}></span>
                        15,000+ Active Jobs
                    </div>

                    <h2 style={{
                        fontSize: '3.25rem',
                        fontWeight: 'bold',
                        color: '#1E293B',
                        marginBottom: '0.75rem',
                        lineHeight: '1.2'
                    }}>
                        Find Your Perfect 
                        <span style={{ color: '#2563EB' }}> Career Match</span>
                    </h2>
                    
                    <p style={{
                        marginBottom: '2.5rem',
                        maxWidth: '28rem',
                        margin: '0 auto 1.5rem auto',
                        fontSize: '0.9rem',
                        color: '#121314ff',
                        padding: '0 1rem',
                        lineHeight: '1.5'
                    }}>
                        Connect with top employers and discover opportunities that match your skills and ambitions. Your dream job is just a search away.
                    </p>

                    {/* Search Bar */}
                    <div style={{
                        background: 'rgba(248, 250, 255, 0.95)',
                        backdropFilter: 'blur(4px)',
                        border: '1px solid rgba(224, 242, 255, 0.5)',
                        borderRadius: '0.75rem',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                        maxWidth: '40rem',
                        margin: '0 auto',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center'
                    }}>
                        {/* Job Search Input */}
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1, paddingLeft: '1rem' }}>
                            <img style={{ height: '1.25rem', width: '1.25rem', opacity: '0.8', marginRight: '0.5rem' }} src={assets.search_icon} alt="Search"/>
                            <input 
                                type="text" 
                                placeholder="Job title or keyword"
                                ref={titleRef}
                                style={{
                                    fontSize: '0.875rem',
                                    padding: '0.75rem 0',
                                    outline: 'none',
                                    width: '100%',
                                    background: 'transparent',
                                    color: '#0f172a',
                                    border: 'none'
                                }}
                            />
                        </div>
                        
                        {/* Location Input */}
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1, paddingLeft: '1rem', borderLeft: '1px solid rgba(224, 242, 255, 0.5)' }}>
                            <img style={{ height: '1.25rem', width: '1.25rem', opacity: '0.8', marginRight: '0.5rem' }} src={assets.location_icon} alt="Location"/>
                            <input 
                                type="text" 
                                placeholder="City or remote"
                                ref={locationRef}
                                style={{
                                    fontSize: '0.875rem',
                                    padding: '0.75rem 0',
                                    outline: 'none',
                                    width: '100%',
                                    background: 'transparent',
                                    color: '#0f172a',
                                    border: 'none'
                                }}
                            />
                        </div>
                        
                        {/* Search Button */}
                        <button onClick={onSearch} style={{
                            background: '#2563EB',
                            color: 'white',
                            padding: '0.75rem 1.5rem',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s',
                            border: 'none',
                            borderLeft: '1px solid rgba(224, 242, 255, 0.5)',
                            cursor: 'pointer'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#1E4FCE'}
                        onMouseOut={(e) => e.target.style.background = '#2563EB'}>
                            Search for jobs
                        </button>
                    </div>

                    {/* Quick Stats */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '2rem',
                        marginTop: '2rem',
                        fontSize: '0.875rem',
                        color: '#09090aff',
                        flexWrap: 'wrap'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                                width: '0.5rem',
                                height: '0.5rem',
                                background: '#0b1e46ff',
                                borderRadius: '50%',
                                marginRight: '0.5rem'
                            }}></div>
                            <span>500+ Companies</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                                width: '0.5rem',
                                height: '0.5rem',
                                background: '#0c4834ff',
                                borderRadius: '50%',
                                marginRight: '0.5rem'
                            }}></div>
                            <span>New jobs daily</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                                width: '0.5rem',
                                height: '0.5rem',
                                background: '#04152fff',
                                borderRadius: '50%',
                                marginRight: '0.5rem'
                            }}></div>
                            <span>Remote friendly</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trusted by section */}
            <div style={{
                marginTop: '3rem',
                textAlign: 'center',
                padding: '2rem 1rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '0.75rem',
                border: '1px solid rgba(226, 232, 240, 0.5)'
            }}>
                <p style={{
                    fontSize: '1rem',
                    color: '#000',
                    marginBottom: '1.5rem',
                    fontWeight: '600'
                }}>
                    Trusted by leading companies worldwide
                </p>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '2.5rem',
                    flexWrap: 'wrap'
                }}>
                    <img 
                        src={assets.microsoft_logo} 
                        alt="Microsoft" 
                        style={{ height: '2.5rem', opacity: '0.7', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.7'}
                    />
                    <img 
                        src={assets.walmart_logo} 
                        alt="Walmart" 
                        style={{ height: '2.5rem', opacity: '0.7', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.7'}
                    />
                    <img 
                        src={assets.accenture_logo} 
                        alt="Accenture" 
                        style={{ height: '2.5rem', opacity: '0.7', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.7'}
                    />
                    <img 
                        src={assets.amazon_logo} 
                        alt="Amazon" 
                        style={{ height: '2.5rem', opacity: '0.7', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.7'}
                    />
                    <img 
                        src={assets.adobe_logo} 
                        alt="Adobe" 
                        style={{ height: '2.5rem', opacity: '0.7', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.7'}
                    />
                    <img 
                        src={assets.samsung_logo} 
                        alt="Samsung" 
                        style={{ height: '2.5rem', opacity: '0.7', transition: 'opacity 0.2s' }}
                        onMouseOver={(e) => e.target.style.opacity = '1'}
                        onMouseOut={(e) => e.target.style.opacity = '0.7'}
                    />
                </div>
            </div>
        </div>
    )
}

export default Hero;