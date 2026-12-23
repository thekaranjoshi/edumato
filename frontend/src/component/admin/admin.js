import React,{Component} from 'react';
import {Link} from 'react-router-dom';

const url = "http://localhost:8900/addcity";

class Admin extends Component{
    constructor(props){
        super(props)

        this.state={
            restaurant:[{
                name:'',
                city_name:'',
                city:'',
                area:'',
                locality:'',
                thumb:'',
                cost:'',
                adress:'',
                type:[{mealtype:'',name:''}],
                cuisine:[{cuisine:'',name:''}]
            }],
            city:[{
                name:'',
                city_name:'',
                city:'',
                area:'',
                country_name:''
            }]
        }
    }

    handleChange = (event) => {
        event.preventDefault();
        const { name, value } = event.target;

        switch (name) {
            case 'name': 
                this.state.city.name=value
                break;
            case 'city_name': 
                this.state.city.city_name=value
                break;
            case 'city': 
                this.state.city.city=value
                break;
            case 'area': 
                this.state.city.area=value
                break;
            case 'country_name': 
                this.state.city.country_name=value
                break;    
            default:
              break;
        }
        
    }

    handleSubmitAddCity = () =>{
        var data = {
            "name":this.state.city.name,
            "city_name":this.state.city.city_name,
            "city":this.state.city.city,
            "area":this.state.city.area,
            "country_name":this.state.city.country_name
        }

        fetch(url,{
            method:'POST',
            headers:{
                'Accept':'application/json',
                'Content-Type':'application/json'
            },
            body:JSON.stringify(data)
        })
        .then((this.props.history.push('/admin')))
    }

    render = () => {
        return(
            <div className="container">   
                <div className="panel panel-primary">
                    <div className="panel-heading">
                        <h4>Add City</h4>
                    </div>
                    <div className="panel-body">
                        <div className="form-group">
                            <label className="control-label">Name of the area</label>
                            <input type="text" name="name" className="form-control" value={this.state.city.name} onChange={this.handleChange}/>
                        </div>
                        <div className="form-group">
                            <label className="control-label">City Name</label>
                            <input type="text" name="city_name" className="form-control" value={this.state.city.city_name} onChange={this.handleChange}/>
                        </div>
                        <div className="form-group">
                            <label className="control-label">City code</label>
                            <input type="text" name="city"  className="form-control" value={this.state.city.city} onChange={this.handleChange}/>
                        </div>
                        <div className="form-group">
                            <label className="control-label">Area code</label>
                            <input type="text" name="area"  className="form-control" value={this.state.city.area} onChange={this.handleChange}/>
                        </div>
                        <div className="form-group">
                            <label className="control-label">Country name</label>
                            <input type="text" name="country_name"  className="form-control" value={this.state.city.country_name}
                            onChange={this.handleChange}/>
                        </div>
                        <Link className="btn btn-success" onClick={this.handleSubmitAddCity}>
                            Submit
                        </Link>
                    </div>
                </div>  
            </div>
        );
    }
}

export default Admin;