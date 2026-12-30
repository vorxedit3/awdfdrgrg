"use client";
import {useEffect,useState} from 'react';
import Logo from './Logo';
export default function Shell(props:{active:string;title?:string;sub?:string;action?:any;adminOnly?:boolean;children:any}){
 const [me,setMe]=useState<any>(null);const [open,setOpen]=useState(false);
 useEffect(()=>{fetch('/api/auth/me').then(async r=>{if(r.status===401){location.href='/login';return}setMe(await r.json())}).catch(()=>{})},[]);
 async function logout(){await fetch('/api/auth/logout',{method:'POST'});location.href='/'}
 if(!me)return <div className="app"><main className="main"><div className="skel"/></main></div>;
 const L=(href:string,k:string,label:string,ic:string)=><a href={href} className={props.active===k?'on':''}><span>{ic}</span>{label}</a>;
 const blocked=props.adminOnly&&!me.isAdmin;
 return <div className="app"><aside className={'side '+(open?'open':'')}><div className="brand"><Logo/></div><div className="grp">WORKSPACE</div>{L('/dashboard','overview','Servers','▦')}{L('/dashboard/create','create','New server','＋')}{L('/dashboard/account','account','Account','◔')}{me.isAdmin&&<div className="grp">ADMIN</div>}{me.isAdmin&&L('/admin','admin','Admin panel','⚙')}
  <div className="me"><div className="av">{me.username.slice(0,1).toUpperCase()}</div><div><b>{me.username}</b><small>{me.isAdmin?'Administrator':'Free plan'}</small><br/><a className="lo" onClick={logout}>Log out</a></div></div></aside>
  <div style={{minWidth:0}}><div className="mtop"><Logo/><button onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button></div>
  <main className="main" onClick={()=>open&&setOpen(false)}>{props.title&&<div className="top"><div><h1>{props.title}</h1>{props.sub&&<p>{props.sub}</p>}</div>{props.action}</div>}{blocked?<div className="alert">This page is for admins only.</div>:props.children}</main></div></div>}
