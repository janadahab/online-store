import React from "react";
import { useAuth } from "./auth";
import { useNavigate } from "react-router-dom";

function Profile() {
    const auth = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        auth.logout();
        navigate('/');
    };

    const handleEditContact = () => {
        navigate('/profile?panel=contact');
    };

    const handleAddAddress = () => {
        navigate('/profile?panel=addresses');
    };

    const handleSignOutAll = () => {
        auth.logout();
        navigate('/');
    };

    return (
        <div className='profile-page'>
            <div className='profile-sidebar'>
                <div className='profile-sidebar-header'>
                    <span className='profile-tab-secondary'>Orders</span>
                    <span className='profile-tab-primary'>Profile</span>
                </div>
            </div>
            <div className='profile-main'>
                <div className='profile-heading'>
                    <h2>Profile</h2>
                </div>
                <section className='profile-card'>
                    <div className='profile-card-row'>
                        <div>
                            <div className='profile-label'>Contact</div>
                            <div className='profile-value'>{auth.user || 'guest'}</div>
                        </div>
                        <button type='button' className='profile-action' onClick={handleEditContact}>Edit</button>
                    </div>
                </section>
                <section className='profile-card'>
                    <div className='profile-card-row'>
                        <div>
                            <div className='profile-label'>Addresses</div>
                            <div className='profile-value secondary'>No addresses added</div>
                        </div>
                        <button type='button' className='profile-action' onClick={handleAddAddress}>Add</button>
                    </div>
                </section>
                <div className='profile-actions'>
                    <button type='button' className='signout-button' onClick={handleLogout}>Sign out</button>
                    <button type='button' className='signout-link' onClick={handleSignOutAll}>Sign out of all devices</button>
                </div>
            </div>
        </div>
    );
}

export default Profile;