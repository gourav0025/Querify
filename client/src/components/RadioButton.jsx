import React, { useState } from 'react';

const RadioButtonGroup = ({setSelectedOption, selectedOption}) => {


  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };

  return (
    <div className='w-full mt-3 p-3 rounded-md border border-black'>
      <h3>Select your role:</h3>
      <div className='flex w-full justify-between'>

      <label className={`cursor-pointer ${selectedOption === 'option1' && "bg-gray-500" } px-2 rounded-md`}>
        <input
         
          type="radio"
          name="options"
          value="option1"
          checked={selectedOption === 'option1'}
          onChange={handleChange}
        />
        Viewer
      </label>
      <br />
      <label className={`cursor-pointer ${selectedOption === 'option2' && "bg-gray-500" } px-2 rounded-md`}>
        <input
          type="radio"
          name="options"
          value="option2"
          checked={selectedOption === 'option2'}
          onChange={handleChange}
        />
        Editor
      </label>
      <br />
      <label className={`cursor-pointer ${selectedOption === 'option3' && "bg-gray-500" } px-2 rounded-md`}>
        <input
          type="radio"
          name="options"
          value="option3"
          checked={selectedOption === 'option3'}
          onChange={handleChange}
        />
        Admin
      </label>

      </div>

    </div>
  );
};

export default RadioButtonGroup;
