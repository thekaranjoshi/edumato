import React,{Component} from 'react';
import {Link} from 'react-router-dom';
import './style.css';

const url = "http://localhost:8900/register";
/*
const validPhoneRegex =
            RegExp(/^(\([0-9]{3}\) |[0-9]{3}-)[0-9]{3}-[0-9]{4}/);

const validateForm = (errors) => {
        let valid = true;
        Object.values(errors).forEach(
        // if we have an error string set valid to false
        (val) => val.length > 0 && (valid = false)
        );
        return valid;
}

class Register extends Component{
    constructor(){
        super()

        this.state={
            user_id:Math.floor(Math.random()*10000),
            name:'',
            phone:'',
            address:'',
            user_name:'',
            password:'',
            errors: {
                name: '',
                phone:'',
                address:'',
                user_name:'',
                password:''
              }
        }
    }
    handleChangeName = (event) => {
        event.preventDefault();
        this.setState({name:event.target.value})
    }
    handleChangePhone = (event) => {
        event.preventDefault();
        this.setState({phone:event.target.value})
    }
    handleChangeAddress = (event) => {
        event.preventDefault();
        this.setState({address:event.target.value})
    }
    handleChangeUserName = (event) => {
        event.preventDefault();
        this.setState({user_name:event.target.value})
    }
    handleChangePassword = (event) => {
        event.preventDefault();
        this.setState({password:event.target.value})
    }
    handleChange = (event) => {
        event.preventDefault();
        const { name, value } = event.target;
        let errors = this.state.errors;
      
        switch (name) {
          case 'name': 
            errors.name = 
              value.length > 0
                ? this.setState({name:value})
                : 'Name cannot be empty!';
            break;
          case 'phone': 
            errors.phone = 
              validPhoneRegex.test(value)
                ? this.setState({phone:value})
                : 'Phone number is not valid!';
            break;
          case 'address': 
            errors.address = 
              value.length > 0
                ? this.setState({address:value})
                : 'Address cannot be empty!';
            break;
          case 'user_name': 
            errors.user_name = 
              value.length < 4
                ? 'Password must be 4 characters long!'
                : this.setState({user_name:value});
            break;
          case 'password': 
            errors.password = 
              value.length < 4
                ? 'Password must be 4 characters long!'
                : bcrypt.hash(value,10)
                .then(hashedpassword=>{
                this.setState({password:hashedpassword});
            })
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
                "_id":this.state.user_id,
                "name": this.state.name,
                "phone": this.state.phone,
                "address": this.state.address,
                "user_name":this.state.user_name,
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
            .then((this.props.history.push('/')))
        }else{
            console.error('Invalid Form')
        }
    }

    render(){
        const {errors} = this.state;
    return(
        <div className="container">
                <div className="panel panel-primary">
                    <div className="panel-heading">
                        <h4>Register</h4>
                    </div>
                    <div className="panel-body">
                        <div className="form-group">
                            <label className="control-label">Name</label>
                            <input type="text" name="name"  className="form-control" value={this.state.name} onChange={this.handleChange}/>
                            {errors.name.length > 0 && 
                                <span className='error'>{errors.name}</span>}
                        </div>
                        <div className="form-group">
                            <label className="control-label">Phone</label>
                            <input type="text" name="phone"  className="form-control" value={this.state.phone} onChange={this.handleChange}/>
                            {errors.phone.length > 0 && 
                                <span className='error'>{errors.phone}</span>}
                        </div>
                        <div className="form-group">
                            <label className="control-label">Address</label>
                            <input type="text" name="address"  className="form-control" value={this.state.address}
                            onChange={this.handleChange}/>
                            {errors.address.length > 0 && 
                                <span className='error'>{errors.address}</span>}
                        </div>
                        <div className="form-group">
                            <label className="control-label">User-Name</label>
                            <input type="text" name="user_name"  className="form-control" value={this.state.user_name}
                            onChange={this.handleChange}/>
                            {errors.user_name.length > 0 && 
                                <span className='error'>{errors.user_name}</span>}
                        </div>
                        <div className="form-group">
                            <label className="control-label">Password</label>
                            <input type="text" name="password"  className="form-control" value={this.state.password}
                            onChange={this.handleChange}/>
                            {errors.password.length > 0 && 
                                <span className='error'>{errors.password}</span>}
                        </div>
                        <button className="btn btn-success" onClick={this.handleSubmit}>
                            Register
                        </button>
                    </div>
                </div>
            </div>
    );
    }
}
*/

const validEmailRegex = RegExp(/^(([^<>()\[\]\.,;:\s@\"]+(\.[^<>()\[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i);
const validateForm = (errors) => {
  let valid = true;
  Object.values(errors).forEach(
    (val) => val.length > 0 && (valid = false)
  );
  return valid;
}

class Register extends Component {
  constructor(props) {
    super(props);
    this.state = {
      user_id:Math.floor(Math.random()*10000),
      fullName: null,
      email: null,
      password: null,
      errors: {
        fullName: '',
        email: '',
        password: '',
      }
    };
  }

  handleChange = (event) => {
    event.preventDefault();
    const { name, value } = event.target;
    let errors = this.state.errors;

    switch (name) {
      case 'fullName': 
        errors.fullName = 
          value.length < 5
            ? 'Full Name must be 5 characters long!'
            : '';
        break;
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
            "_id":this.state.user_id,
            "name": this.state.fullName,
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
      .then((this.props.history.push('/login')))
  }else{
      console.error('Invalid Form')
  }
}

  render() {
    const {errors} = this.state;
    return (
      <div className='wrapper'>
        <div className='form-wrapper'>
          <h2>Create Account</h2>
          <form onSubmit={this.handleSubmit} noValidate>
            <div className='fullName'>
              <label htmlFor="fullName">Full Name</label>
              <input type='text' name='fullName' onChange={this.handleChange} noValidate />
              {errors.fullName.length > 0 && 
                <span className='error'>{errors.fullName}</span>}
            </div>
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
              <button>Create</button>
            </div>
            <h5>
                <Link to="/login">Already have an account ?</Link>
            </h5>
          </form>
        </div>
      </div>
    );
  }
}

export default Register;