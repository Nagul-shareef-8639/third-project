import React, { useState, useEffect, useRef } from 'react';

const NavigationComponent = () => {
    // State management
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [searchQuery, setSearchQuery] = useState('');
    // Removed cart and wishlist counters

    // Refs
    const navbarRef = useRef(null);
    const searchInputRef = useRef(null);

    // Navigation data
    const navigationItems = [
        {
            id: 'home',
            label: 'Home',
            icon: 'fas fa-home',
            href: '#home'
        },
        {
            id: 'collections',
            label: 'Collections',
            icon: 'fas fa-gem',
            href: '#collections'
        },
        {
            id: 'products',
            label: 'Products',
            icon: 'fas fa-ring',
            href: '#products',
            hasDropdown: true,
            dropdownItems: [
                {
                    section: 'Jewelry Types',
                    items: [
                        { label: 'Rings', icon: 'fas fa-ring', href: '#rings' },
                        { label: 'Necklaces', icon: 'fas fa-necklace', href: '#necklaces' },
                        { label: 'Earrings', icon: 'fas fa-earrings', href: '#earrings' },
                        { label: 'Bracelets', icon: 'fas fa-bracelet', href: '#bracelets' }
                    ]
                },
                {
                    section: 'Categories',
                    items: [
                        { label: 'Wedding', icon: 'fas fa-heart', href: '#wedding' },
                        { label: 'Casual', icon: 'fas fa-star', href: '#casual' },
                        { label: 'Luxury', icon: 'fas fa-crown', href: '#luxury' },
                        { label: 'Vintage', icon: 'fas fa-clock', href: '#vintage' }
                    ]
                }
            ]
        },
        {
            id: 'about',
            label: 'About',
            icon: 'fas fa-info-circle',
            href: '#about'
        },
        {
            id: 'contact',
            label: 'Contact',
            icon: 'fas fa-envelope',
            href: '#contact'
        }
    ];

    // Scroll effect handler
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setIsScrolled(scrollY > 50);

            // Update active section based on scroll position
            const sections = ['home', 'collections', 'products', 'about', 'contact'];
            const currentSection = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });

            if (currentSection) {
                setActiveSection(currentSection);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Focus search input when search opens
    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isSearchOpen]);

    // Close mobile menu on resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768 && isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isMobileMenuOpen]);

    // Smooth scroll handler
    const handleSmoothScroll = (href) => {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (isMobileMenuOpen) {
                setIsMobileMenuOpen(false);
            }
        }
    };

    // Search handler
    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log('Searching for:', searchQuery);
            // Implement search functionality here
            setSearchQuery('');
            setIsSearchOpen(false);
        }
    };

    // Mobile menu toggle
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
        document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
    };

    // Search toggle
    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    // Close search on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isSearchOpen && !event.target.closest('.search-container')) {
                setIsSearchOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isSearchOpen]);

    // Removed ripple effect handler

    return (
        <>
            {/* CSS Animation Keyframes */}
            <style jsx>{`
                @keyframes ripple-animation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `}</style>

            {/* Navigation Bar */}
            <nav 
                ref={navbarRef}
                className={`navbar ${isScrolled ? 'scrolled' : ''}`}
                id="navbar"
            >
                <div className="nav-container">
                    {/* Logo Section */}
                    <div className="logo-section">
                        <div className="logo">
                            <div className="logo-icon">
                                <i className="fas fa-gem"></i>
                            </div>
                            <div className="logo-text">
                                <span className="brand-name">Aparna</span>
                                <span className="brand-subtitle">Jewellery</span>
                            </div>
                        </div>
                    </div>

                    {/* Main Navigation Menu */}
                    <div className="nav-menu">
                        <ul className="nav-list">
                            {navigationItems.map((item) => (
                                <li key={item.id} className="nav-item">
                                    {item.hasDropdown ? (
                                        <div className="dropdown">
                                            <a 
                                                href={item.href}
                                                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleSmoothScroll(item.href);
                                                }}
                                            >
                                                <span className="nav-icon">
                                                    <i className={item.icon}></i>
                                                </span>
                                                <span className="nav-text">{item.label}</span>
                                                <span className="dropdown-arrow">
                                                    <i className="fas fa-chevron-down"></i>
                                                </span>
                                                <div className="nav-indicator"></div>
                                            </a>
                                            <div className="dropdown-menu">
                                                <div className="dropdown-content">
                                                    {item.dropdownItems.map((section, index) => (
                                                        <div key={index} className="dropdown-section">
                                                            <h3>{section.section}</h3>
                                                            {section.items.map((subItem, subIndex) => (
                                                                <a 
                                                                    key={subIndex}
                                                                    href={subItem.href}
                                                                    className="dropdown-link"
                                                                    onClick={(e) => {
                                                                        e.preventDefault();
                                                                        handleSmoothScroll(subItem.href);
                                                                    }}
                                                                >
                                                                    <i className={subItem.icon}></i>
                                                                    <span>{subItem.label}</span>
                                                                </a>
                                                            ))}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <a 
                                            href={item.href}
                                            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleSmoothScroll(item.href);
                                            }}
                                        >
                                            <span className="nav-icon">
                                                <i className={item.icon}></i>
                                            </span>
                                            <span className="nav-text">{item.label}</span>
                                            <div className="nav-indicator"></div>
                                        </a>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right Side Actions */}
                    <div className="nav-actions">
                        <div className="action-item search-container">
                            <button 
                                className="search-btn" 
                                onClick={toggleSearch}
                            >
                                <i className="fas fa-search"></i>
                            </button>
                            <div className={`search-box ${isSearchOpen ? 'active' : ''}`}>
                                <form onSubmit={handleSearch}>
                                    <input 
                                        ref={searchInputRef}
                                        type="text" 
                                        placeholder="Search jewelry..." 
                                        className="search-input"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <button type="submit" className="search-submit">
                                        <i className="fas fa-search"></i>
                                    </button>
                                </form>
                            </div>
                        </div>
                        
                        <div className="action-item">
                            <button className="wishlist-btn">
                                <i className="fas fa-heart"></i>
                            </button>
                        </div>
                        
                        <div className="action-item">
                            <button className="cart-btn">
                                <i className="fas fa-shopping-bag"></i>
                            </button>
                        </div>
                        
                        <div className="action-item">
                            <button className="user-btn">
                                <i className="fas fa-user"></i>
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div 
                        className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={toggleMobileMenu}
                    >
                        <div className="hamburger">
                            <span className="hamburger-line"></span>
                            <span className="hamburger-line"></span>
                            <span className="hamburger-line"></span>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-menu">
                        <div className="mobile-menu-header">
                            <div className="mobile-logo">
                                <i className="fas fa-gem"></i>
                                <span>Aparna Jewellery</span>
                            </div>
                            <button 
                                className="mobile-close"
                                onClick={toggleMobileMenu}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                        <div className="mobile-menu-content">
                            <ul className="mobile-nav-list">
                                {navigationItems.map((item) => (
                                    <li key={item.id}>
                                        <a 
                                            href={item.href}
                                            className="mobile-nav-link"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                handleSmoothScroll(item.href);
                                            }}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default NavigationComponent;
