/*import React, { useState } from 'react';
import {Link} from 'react-router-dom';
import { Button, FormGroup, FormControl, FormLabel } from "react-bootstrap";
import './login.css';

const url = "http://localhost:8900/login";

const validEmailRegex = RegExp(/^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i);

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function validateForm() {
        return email.length > 0 && password.length > 0;
    }

    function handleSubmit(event) {
        var data={
            "email":email,
            "password":password
        }
        fetch(url,{
            method:'POST',
            headers:{
                'Accept':'application/json',
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })
        .then()
    }

    return (
        <div className="Login">
        <form onSubmit={handleSubmit}>
            <FormGroup controlId="email" bsSize="large">
            <FormLabel>Email</FormLabel>
            <FormControl
                autoFocus
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            </FormGroup>
            <FormGroup controlId="password" bsSize="large">
            <FormLabel>Password</FormLabel>
            <FormControl
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
            />
            </FormGroup>
            <Button block bsSize="large" onClick={handleSubmit()} disabled={!validateForm()} type="submit">
            Login
            </Button>
            <h5>
                <Link to="/register">Dont have an account ?</Link>
            </h5>
        </form>
        </div>
    );
}

export default Login;
*/

import React,{Component} from 'react';
import {Link} from 'react-router-dom';
import './login.css';

const url = "http://localhost:8900/login";

const validEmailRegex = RegExp(/^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i);
const validateForm = (errors) => {
  let valid = true;
  Object.values(errors).forEach(
    (val) => val.length > 0 && (valid = false)
  );
  return valid;
}

class Login extends Component {
    constructor(props) {
      super(props);
      this.state = {
        email: null,
        password: null,
        errors: {
          email: '',
          password: ''
        }
      };
    }
  
    handleChange = (event) => {
      event.preventDefault();
      const { name, value } = event.target;
      let errors = this.state.errors;
  
      switch (name) {
        case 'email': 
          errors.email = 
            validEmailRegex.test(value)
              ? ''
              : 'Email is not valid!';
          break;
        case 'password': 
          errors.password = 
            value.length < 8
              ? 'Password must be 8 characters long!'
              : '';
          break;
        default:
          break;
      }
  
      this.setState({errors, [name]: value});
    }
  
    handleSubmit = (event) => {
      event.preventDefault();
      if(validateForm(this.state.errors)) {
        console.info('Valid Form')
          var data={
              "email":this.state.email,
              "password":this.state.password
          }
          fetch(url,{
            method:'POST',
            headers:{
                'Accept':'application/json',
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })
        .then((res) => res.json())
        .then((data) => {
          if(data.user.role=="admin"){
            sessionStorage.setItem('ltk',data.token)
            sessionStorage.setItem('name',data.user.role)
            this.props.history.push('/admin')
          }else{
            sessionStorage.setItem('ltk',data.token)
            sessionStorage.setItem('name',data.user.name)
            this.props.history.push('/')
          }
      })
    }else{
        console.error('Invalid Form')
    }
  }
  
    render() {
      const {errors} = this.state;
      return (
        <div className='wrapper'>
          <div className='form-wrapper'>
            <h2>Login</h2>
            <form onSubmit={this.handleSubmit} noValidate>
              <div className='email'>
                <label htmlFor="email">Email</label>
                <input type='email' name='email' onChange={this.handleChange} noValidate />
                {errors.email.length > 0 && 
                  <span className='error'>{errors.email}</span>}
              </div>
              <div className='password'>
                <label htmlFor="password">Password</label>
                <input type='password' name='password' onChange={this.handleChange} noValidate />
                {errors.password.length > 0 && 
                  <span className='error'>{errors.password}</span>}
              </div>
              <div className='info'>
                <small>Password must be eight characters in length.</small>
              </div>
              <div className='submit' onClick={this.handleSubmit}>
                <button>Login</button>
              </div>
              <h5>
                  <Link to="/register">Don't have an account have an account ?</Link>
              </h5>
            </form>
          </div>
        </div>
      );
    }
  }

  export default Login;