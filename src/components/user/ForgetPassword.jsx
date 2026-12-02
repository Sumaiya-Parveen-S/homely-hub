import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { forgotPassword } from '../../store/User/user-action';

const ForgetPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.user);

  const submitHandler = async (event) => {
    event.preventDefault();
    await dispatch(forgotPassword(email));
    setSent(true);
    toast.success('Password reset instructions submitted');
  };

  return (
    <div className="row wrapper">
      <form onSubmit={submitHandler} className="col-10 col-lg-5">
        <h1>Reset password</h1>
        {sent ? (
          <p className="text-center text-muted">
            If an account exists for this email, a reset link has been sent.
          </p>
        ) : (
          <>
            <div className="form-group">
              <label htmlFor="forgot_email">Email address</label>
              <input id="forgot_email" type="email" className="form-control" required value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <button type="submit" className="loginbutton btn-block py-3" disabled={loading}>
              {loading ? 'Sending...' : 'Send reset link'}
            </button>
          </>
        )}
        <Link className="d-block mt-3 text-center" to="/login">Back to login</Link>
      </form>
    </div>
  );
};

export default ForgetPassword;