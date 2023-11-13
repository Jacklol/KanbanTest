import React from 'react';
import Picker from 'react-mobile-picker';



export const DatePicker = ({pickerValue, setPickerValue, selections}) => {


  return (
    <Picker value={pickerValue} onChange={setPickerValue}>
{/*     {Object.keys(selections).map(name => (
      <Picker.Column key={name} name={name}>
        {selections[name]&& selections[name].map(option => (
          <Picker.Item key={option} value={option}>
            {option}
          </Picker.Item>
        ))}
      </Picker.Column>
    ))} */}
  </Picker>
  );
};

export default DatePicker;