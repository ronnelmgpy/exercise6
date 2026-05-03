import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../store/userStore';

const AccountSetupPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
    },
  });

  const navigate = useNavigate();
  const updateProfile = useUserStore((state) => state.updateProfile);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [setupError, setSetupError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setSetupError('File size must be less than 5MB');
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setSetupError('Please select an image file');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
        setPreviewUrl(reader.result);
        setSetupError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data) => {
    setSetupError('');

    if (!data.firstName.trim() || !data.lastName.trim()) {
      setSetupError('First name and last name are required');
      return;
    }

    try {
      updateProfile({
        firstName: data.firstName,
        lastName: data.lastName,
        profilePhoto: profilePhoto,
      });
      navigate('/home');
    } catch (error) {
      setSetupError('Failed to complete account setup. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="page-title">Complete Your Profile</div>
        <p className="page-subtitle">Add some personal information</p>

        {setupError && <div className="error-message">{setupError}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Profile Photo Upload */}
          <div className="file-input-wrapper">
            <label htmlFor="profilePhoto" className="file-input-label">
              {previewUrl ? '📷 Change Photo' : '📷 Upload Profile Photo'}
              <input
                id="profilePhoto"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>
            {previewUrl && (
              <img src={previewUrl} alt="Profile Preview" className="preview-image" />
            )}
          </div>

          {/* First Name */}
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              id="firstName"
              type="text"
              placeholder="Enter your first name"
              {...register('firstName', {
                required: 'First name is required',
                minLength: {
                  value: 2,
                  message: 'First name must be at least 2 characters',
                },
                maxLength: {
                  value: 50,
                  message: 'First name cannot exceed 50 characters',
                },
              })}
            />
            {errors.firstName && (
              <span className="form-error">{errors.firstName.message}</span>
            )}
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              id="lastName"
              type="text"
              placeholder="Enter your last name"
              {...register('lastName', {
                required: 'Last name is required',
                minLength: {
                  value: 2,
                  message: 'Last name must be at least 2 characters',
                },
                maxLength: {
                  value: 50,
                  message: 'Last name cannot exceed 50 characters',
                },
              })}
            />
            {errors.lastName && (
              <span className="form-error">{errors.lastName.message}</span>
            )}
          </div>

          <button type="submit" className="btn btn-primary">
            Complete Setup
          </button>
        </form>
      </div>
    </div>
  );
};

export default AccountSetupPage;
