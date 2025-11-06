import React, { useContext, useState } from "react";
import {PostContext} from '../context/PostContext';
import { ValidateEmail, ValidateName, ValidateAddress, ValidateComment } from "react";

export default function FeedbackModel() {
 
    const {state, dispatch} = useContext(PostContext);
    const {isFeedbackOpen} = state;

    //form field
    const [form, setForm] = useState({
        firstname: '',
        lastname: '',
        address: '',
        country: '',
        email: '',
        phone: ''
    });
   
    const [errpts, setErrors] = useState({});
    
    const close = () =>
    {
        setForm({firstname: '',
        lastname: '',
        address: '',
        country: '',
        email: '',
        phone: ''});
        setErrors({});
        dispatch({type: 'toggle_feedback'});
    }
    const handleChange = (e) => {
        setForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));

        //simple validation
        const validate = () => {
            const errs = {};
            if (!form.firstname) errs.firstname = 'First name is required';
            if (!form.lastname) errs.lastname = 'Last name is required';
            if (!form.address) errs.address = 'Address is required';
            if (!form.country) errs.country = 'Country is required';
            if (!form.email) errs.email = 'Email is required';
            if (!form.phone) errs.phone = 'Phone is required';
            return errs;
        }

        const handleSubmit = (e) => {
            e.preventDefault();
            const v = validate();
            setErrors(v);
            if(Object)
            setErrors(errs);
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = ValidateEmail(form.email) && ValidateName(form.firstname) && ValidateName(form.lastname) && ValidateAddress(form.address) && ValidateComment(form.comment);
    }
    return (
             <div className="model-backdrop">
                <div className="model">
                    <h2>we are listening</h2>
                    <form onSubmit={handleSubmit} className="feedback-from">
                       <label>
                        First Name
                        <input name="firstname" 
                        value={form.firstname}
                         onChange={handleChange}
                         />
                        {errors.firstname && 
                          (<small className="error">{errors.firstname}</small>
                        )}
                        </label>

                        <label>
                        Last Name
                        <input name="lastname" 
                        value={form.lastname}
                         onChange={handleChange}
                         />
                        {errors.lastname && 
                          (<small className="error">{errors.lastname}</small>
                        )}
                        </label>
                        
                         <label>
                        Message
                        <textarea name="address" value={form.address} onChange={handleChange}/>
                        {errors.address && (<small className="error">{errors.address}</small>)}
                        </label>

                        <label>
                       Country
                        <input name="country" 
                        value={form.country}
                         onChange={handleChange}
                         />
                        {errors.country && 
                          <small className="error">{errors.country}</small>
                        }
                        </label>

                         <label>
                       Phone Number
                        <input name="phone" 
                        value={form.phone}
                         onChange={handleChange}
                         maxLength="10"
                         />
                        {errors.phone && 
                          <small className="error">{errors.phone}</small>
                        }
                        </label>

                      <div className="model-actions">
                           <button type="button" onClick={close}>
                            Cancel
                           </button>
                           <button type="submit">Submit</button>
                      </div>
                    </form>
                </div>
             </div>
    )
}
   
