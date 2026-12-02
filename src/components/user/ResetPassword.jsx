import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { resetPassword } from '../../store/User/user-action';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const submitHandler = async (event) => {
    event.preventDefault();
    if (password !== passwordConfirm) {
      toast.error('Passwords do not match');
      return;
    }
    await dispatch(resetPassword({ password, passwordConfirm }, token));
    toast.success('Password updated');
    navigate('/login');
  };

  return (
    <div className="row wrapper">
      <form onSubmit={submitHandler} className="col-10 col-lg-5">
        <h1>Choose new password</h1>
        <div className="form-group">
          <label htmlFor="new_password">New password</label>
          <input id="new_password" type="password" className="form-control" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} />
        </div>
        <div className="form-group">
          <label htmlFor="confirm_password">Confirm password</label>
          <input id="confirm_password" type="password" className="form-control" required minLength={6} value={passwordConfirm} onChange={(event) => setPasswordConfirm(event.target.value)} />
        </div>
        <button type="submit" className="loginbutton btn-block py-3">Update password</button>
      </form>
    </div>
  );
};

export default ResetPassword;