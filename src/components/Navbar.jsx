import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'

const Navbar = () => {
    const { openSignIn } = useClerk()
    const { isSignedIn, user, isLoaded } = useUser()

    return (
        <>
            {/* CSS to override Clerk's font styling */}
            <style>
                {`
                /* Override Clerk modal and popover fonts to match navbar text exactly */
                .cl-modal,
                .cl-modalContent,
                .cl-card,
                .cl-userButtonPopover,
                .cl-userButtonPopoverCard {
                    font-family: inherit !important;
                    font-size: 16px !important;
                }

                /* All text elements within Clerk components */
                .cl-modal *,
                .cl-modalContent *,
                .cl-card *,
                .cl-userButtonPopover *,
                .cl-userButtonPopoverCard * {
                    font-family: inherit !important;
                    font-weight: normal !important;
                }

                /* Header styling - same as navbar text */
                .cl-headerTitle {
                    font-size: 16px !important;
                    font-weight: normal !important;
                    font-family: inherit !important;
                    color: #374151 !important;
                }

                .cl-headerSubtitle {
                    font-size: 16px !important;
                    font-weight: normal !important;
                    color: #374151 !important;
                    font-family: inherit !important;
                }

                /* Profile section styling - same as navbar text */
                .cl-profileSectionTitle,
                .cl-formFieldLabel {
                    font-size: 16px !important;
                    font-weight: normal !important;
                    color: #374151 !important;
                    font-family: inherit !important;
                }

                .cl-profileSectionContent,
                .cl-formFieldInput,
                .cl-menuItem,
                .cl-userButtonPopoverActionButtonText {
                    font-size: 16px !important;
                    font-weight: normal !important;
                    color: #374151 !important;
                    font-family: inherit !important;
                }

                /* Button styling - same as navbar text */
                .cl-formButtonPrimary,
                .cl-formButtonSecondary {
                    font-family: inherit !important;
                    font-size: 16px !important;
                    font-weight: normal !important;
                }

                /* Profile name styling - same as navbar text */
                .cl-userPreviewMainIdentifier {
                    font-size: 16px !important;
                    font-weight: normal !important;
                    color: #374151 !important;
                    font-family: inherit !important;
                }

                /* Popover styling - same as navbar text */
                .cl-userButtonPopoverActionButton {
                    font-family: inherit !important;
                    font-size: 16px !important;
                    font-weight: normal !important;
                }

                /* Additional text elements - same as navbar text */
                .cl-formFieldHintText,
                .cl-formFieldErrorText,
                .cl-alertText,
                .cl-dividerText {
                    font-family: inherit !important;
                    font-size: 16px !important;
                    font-weight: normal !important;
                    color: #374151 !important;
                }

                /* Email address and other content */
                .cl-profileSectionPrimaryButton,
                .cl-menuList,
                .cl-menuAction {
                    font-family: inherit !important;
                    font-size: 16px !important;
                    font-weight: normal !important;
                    color: #374151 !important;
                }
                `}
            </style>

            <div style={{boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', padding: '16px 0', backgroundColor: 'white'}}>
                <div style={{maxWidth: '1200px', padding: '0 16px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <img src={assets.logo} alt="Logo" style={{height: '40px'}} />
                    
                    {/* Check if Clerk is loaded first */}
                    {!isLoaded ? (
                        // Loading state
                        <div style={{width: '80px', height: '36px', backgroundColor: '#f3f4f6', borderRadius: '9999px'}}></div>
                    ) : isSignedIn && user ? (
                        // User is signed in - show user info
                        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                            <Link 
                                to={'/applications'} 
                                style={{color: '#374151', textDecoration: 'none', cursor: 'pointer', fontSize: '16px'}}
                            >
                                Applied Jobs
                            </Link>
                            <span style={{color: '#374151'}}>|</span>
                            <span style={{color: '#374151', fontSize: '16px'}}>
                                Hi, {user.firstName + " " + user.lastName}
                            </span>
                            <UserButton 
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        avatarBox: {
                                            width: '36px',
                                            height: '36px'
                                        }
                                    }
                                }}
                            />
                        </div>
                    ) : (
                        // User is not signed in - show login options
                        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                            <button style={{color: '#374151', background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px'}}>
                                Recruiter Login
                            </button>
                            
                            <button onClick={e => openSignIn()}    
                                style={{
                                    backgroundColor: '#2563eb',
                                    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                                    color: 'white',
                                    padding: '8px 36px',
                                    borderRadius: '9999px',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    fontSize: '16px',
                                    transition: 'all 0.3s ease',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #1d4ed8, #1e40af)';
                                    e.target.style.transform = 'translateY(-1px)';
                                    e.target.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #2563eb, #1d4ed8)';
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = 'none';
                                }}
                                onMouseDown={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #1e40af, #1e3a8a)';
                                    e.target.style.transform = 'translateY(0)';
                                }}
                                onMouseUp={(e) => {
                                    e.target.style.background = 'linear-gradient(135deg, #1d4ed8, #1e40af)';
                                    e.target.style.transform = 'translateY(-1px)';
                                }}
                            >
                                Login
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Navbar