/********************************************************************************* * WEB422 – Assignment 3
* * I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
*
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html * * Name: Javier Barreto Student ID: 172535221 Date: December 11, 2026
*
* Vercel App (Deployed) Link: https://user-api-kappa-five.vercel.app?_vercel_share=t79Ik7qNIbD18ZsZ2xgYmAZD0qPThLIf *********************************************************************************/


import PageHeader from "@/components/PageHeader";
import { Form, useForm } from 'react-hook-form';
import { Button, Col, Container, FormLabel, Row } from 'react-bootstrap';
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Home(){
    const router = useRouter();

    const {register, handleSubmit, setValue, formState:{errors}} = useForm({
        defaultValues: {
            author: '',
            title: '',
            subject: '',
            language: '',
            first_published_year: 1
        },
    });

    useEffect(() =>{
        let data= {
            author: '',
            title: '',
            subject: '',
            language: '',
            first_published_year: ''
        }

        for (const prop in data){
            setValue(prop,data[prop])
        }
        
    }, [])


    function submitForm(data){
        //data.preventDefault();
        
        router.push({            
            pathname: '/books',
            query: Object.fromEntries(Object.entries(data).filter(([key, value]) => value !== ''))
        })
    }

    return(<>
    <PageHeader text="Book Finder" subtext="Please fill all the information (specially the author)" />
    <form onSubmit={handleSubmit(submitForm)}>

        <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Author Name" {...register("author", {required: true})}/>
        </div>
            {errors.author?.type === "required" && <span>Author Name Is Required</span>}

        <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Title" {...register("title")}/>
        </div>

        <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Subject" {...register("subject")}/>
        </div>

        <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Language" {...register("language")}/>
        </div>

        <div className="input-group mb-3">
            <input type="number" className="form-control" placeholder="Publish Year" {...register("first_publish_year")}/>
        </div>

        <div className="col-12">
            <button type="submit" className="btn btn-primary" disabled={Object.keys(errors).length > 0}>Submit</button>
        </div>

        {/* Author: <br />
         <input {...register("author")} /><br /><br />

        Title: <br />
         <input {...register("title")} /><br /><br />

        Subject: <br />
         <input {...register("subject")} /><br /><br />

        Language: <br />
         <input {...register("language")} /><br /><br />

        Published Year: <br />
         <input {...register("first_publish_year")} /><br /><br /> */}


    </form>
    
    </>)
}