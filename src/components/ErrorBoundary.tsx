import { Component, type ReactNode } from "react";

export default class ErrorBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state = {failed:false};
  static getDerivedStateFromError() {return {failed:true};}
  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="page"><h1>Saturday kitchen</h1><p role="alert">Something went wrong while displaying the cookbook. Try reloading or clearing only the temporary meal plan.</p><div className="planner-actions"><button className="primary-action" onClick={()=>location.reload()}>Reload</button><button className="secondary" onClick={()=>{if(window.confirm("Clear your temporary meal plan and reload?")){try{sessionStorage.removeItem("our-kitchen:saturday-session:v1");}catch{}location.href=location.pathname;}}}>Clear draft and reload</button></div></main>;
  }
}
