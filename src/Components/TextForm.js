
import React from 'react';
import { useState } from 'react';

export default function TextForm({showAlert, mode}) {
    const handleOnChange = (e) => {
        console.log(e.target.value);
        setText(e.target.value);
    }
    const [text, setText] = useState('');
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
        showAlert('Text Converted to Upper Case', 'success');
    }
    const handleLowClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
        showAlert('Text Converted to Lower Case', 'success');
    }
    const handleReverseClick = () => {
        let newText = text.split('').reverse().join('');
        setText(newText);
        showAlert('Text Reversed', 'success');
    }
 
    const copyText = () => {
      const text= document.getElementById('mytext');
      text.select();
        navigator.clipboard.writeText(text.value);
        showAlert('Text Copied to Clipboard', 'success');
    }
    const removeExtraspaces = () => { 
        let newText = text.split(/[ ]+/).join(' ');
        setText(newText);
        showAlert('Text Removed Extra Spaces', 'success');
    }
  return (
    <>
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <div className={`card shadow p-4 bg-${mode} text-${mode==='light'?'dark':'light'}`}>
          <h4 className="text-center mb-4">Formatter</h4>
            <div className="mb-3">
              <label  className="form-label">Enter your text here</label>
              <textarea className={`form-control bg-${mode==='light'?'light':'secondary'} text-${mode==='light'?'dark':'light'}`} id="mytext" rows="3" onChange={handleOnChange} value={text}></textarea>
            </div>
            <div className='d-flex gap-2'>
            <button type="submit" onClick={handleUpClick} className="btn btn-primary">Upper Case</button>
            <button type="submit" onClick={handleLowClick} className="btn btn-primary">Lower Case</button>
            <button type="submit" onClick={handleReverseClick} className="btn btn-primary">Reverse Text</button>
            <button type="submit" onClick={copyText} className="btn btn-primary">Copy Text</button>
            <button type="submit" onClick={removeExtraspaces} className="btn btn-primary "> Remove Extra Spaces</button>
            </div>  
        </div>
      </div>
     <div className="container">
    <h1>Your Text Summary</h1>
    <p>
        Total {
            text.trim().length === 0
                ? 0
                : text.trim().split(/\s+/).length
        } words and {text.length} characters
    </p>
        <p>total time to read {
            text.trim().length === 0
                ? 0
                : text.trim().split(/\s+/).length*0.007
        } minutes</p>
      </div>
    </>
  );
}