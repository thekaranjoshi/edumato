/*
import React,{Component} from 'react';
import {Link} from 'react-router-dom';

const Header = () => {
    return(
        <nav className="navbar navbar-inverse">
            <div className="container-fluid">
                <div className="navbar-header">
                <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#myNavbar">
                    <span className="icon-bar"></span>
                    <span className="icon-bar"></span>
                    <span className="icon-bar"></span>
                </button>
                <Link to="/" className="navbar-brand">Edumato</Link>
                </div>
                <div className="collapse navbar-collapse" id="myNavbar">
                <ul className="nav navbar-nav">
                    <li ><Link to="/">Home</Link></li>
                    <li><Link to="/vieworder">Booking</Link></li>
                </ul>
                <ul class="nav navbar-nav navbar-right">
                    <li><Link to="/register"><span class="glyphicon glyphicon-user"></span> Sign Up</Link></li>
                    <li><Link to="/login"><span class="glyphicon glyphicon-log-in"></span> Login</Link></li>
                </ul>
                </div>
            </div>
        </nav>
    )
}

export default Header;
*/

import React,{Component} from 'react';
import {Link} from 'react-router-dom';

class Header extends Component{
    constructor(){
        super()

        this.state={
            username:''
        }
    }

    conditional_menu = () => {
        if(sessionStorage.getItem('ltk')===null||sessionStorage.getItem('ltk')===undefined){
            return(
                <ul className="nav navbar-nav navbar-right">
                    <li><Link to="/register"><span className="glyphicon glyphicon-user"></span> Sign Up</Link></li>
                    <li><Link to="/login"><span className="glyphicon glyphicon-log-in"></span> Login</Link></li>
                </ul>
            )
        }else{
            return(
                <ul class="nav navbar-nav navbar-right">
                    <li><a href=''>Welcome {sessionStorage.getItem('name')}</a></li>
                    <li><Link to="/profile"><span className="glyphicon glyphicon-user"></span> Profile</Link></li>
                </ul>
            )
        }
    }
    render(){
        return(
            <nav className="navbar navbar-inverse">
            <div className="container-fluid">
                <div className="navbar-header">
                <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#myNavbar">
                    <span className="icon-bar"></span>
                    <span className="icon-bar"></span>
                    <span className="icon-bar"></span>
                </button>
                <Link to="/" className="navbar-brand">Edumato</Link>
                </div>
                <div className="collapse navbar-collapse" id="myNavbar">
                <ul className="nav navbar-nav">
                    <li ><Link to="/">Home</Link></li>
                    <li><Link to="/vieworder">Booking</Link></li>
                </ul>
                <ul>
                    {this.conditional_menu()}
                </ul>
                </div>
            </div>
            </nav>
        )
    }
}

export default Header;