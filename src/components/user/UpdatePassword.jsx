import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { updatePassword } from '../../store/User/user-action';

const UpdatePassword = () => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.user);
  const [passwords, setPasswords] = useState({ passwordCurrent: '', password: '', passwordConfirm: '' });

  const submitHandler = async (event) => {
    event.preventDefault();
    if (passwords.password !== passwords.passwordConfirm) {
      toast.error('Passwords do not match');
      return;
    }
    await dispatch(updatePassword(passwords));
    toast.success('Password changed');
  };

  return (
    <div className="row wrapper">
      <form onSubmit={submitHandler} className="col-10 col-lg-5">
        <h1>Change password</h1>
        {[
          ['passwordCurrent', 'Current password'],
          ['password', 'New password'],
          ['passwordConfirm', 'Confirm new password'],
        ].map(([name, label]) => (
          <div className="form-group" key={name}>
            <label htmlFor={name}>{label}</label>
            <input id={name} name={name} type="password" className="form-control" required minLength={6}
              value={passwords[name]} onChange={(event) => setPasswords({ ...passwords, [name]: event.target.value })} />
          </div>
        ))}
        <button type="submit" className="loginbutton btn-block py-3" disabled={loading}>
          {loading ? 'Updating...' : 'Update password'}
        </button>
      </form>
    </div>
  );
};

export default UpdatePassword;