export default function EnquirySection(){
  return (
    <>
<section className="solid" id="contact"><div className="wrap"><span className="eyebrow">Start your project</span><h2 data-split>Tell us what you’re planning.</h2>
<p style={{maxWidth:'460px',marginTop:'24px',color:'#333'}}>Share a few details and MIDALCO can get back to discuss the product, measurements and next steps.</p>
<form id="f" noValidate>
<label>Your name *<input name="name" autoComplete="name" placeholder="Name" required /><span className="err"></span></label>
<label>Phone number *<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" required /><span className="err"></span></label>
<label>Project location *<input name="loc" placeholder="Town / panchayat" required /><span className="err"></span></label>
<label>Product interest<select name="prod"><option>Not sure yet</option><option>Windows</option><option>Doors</option><option>Profile systems</option></select></label>
<label>Approx. number of openings<input name="n" inputMode="numeric" placeholder="Not sure" /></label>
<label className="f">Project details<textarea name="d" rows="3" placeholder="New construction or renovation? Any approximate sizes or other details?"></textarea></label>
<div className="f"><button className="btn" type="submit">Continue to WhatsApp ↗</button></div>
<p className="note" id="fn">Submitting opens WhatsApp with your enquiry details. You can review the message before sending.</p></form></div></section>
    </>
  );
}
