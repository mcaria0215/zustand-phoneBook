import React, { useState } from 'react'
import { Box, TextField, Button } from '@mui/material';
import usePhoneBookStore from '../store/usePhoneBookStore';

const ContactForm = () => {
  const { addContact } = usePhoneBookStore();
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');  
  const [isNumberError, setIsNumberError] = useState(false);

  const handleAddContact = ()=>{
    if(!name.trim() || !phoneNumber.trim()) return

    if (isNumberError) {
      alert("연락처에 숫자만 입력해 주세요.");
      return; 
    }

    addContact(name, phoneNumber);
    setName('');
    setPhoneNumber('');
    setIsNumberError(false);
  }

  const handleKeyPress = (e) => {    
    if (e.key === 'Enter') {
      handleAddContact();
      e.preventDefault();
    }
  };

  const handlePhoneNumberChange = (e) => {
    const value = e.target.value;
    const isOnlyDigits = /^[0-9-]*$/.test(value); 
    
    setPhoneNumber(value);

    if (!isOnlyDigits && value.length > 0) {
      setIsNumberError(true);
    } else {
      setIsNumberError(false);
    }
  };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
      <TextField 
        id="outlined-basic"
        label="이름"
        variant="outlined"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />
      <TextField
        id="outlined-basic"
        variant="outlined"
        label="연락처"
        value={phoneNumber}
        onChange={handlePhoneNumberChange}
        error={isNumberError}
        helperText={isNumberError ? "숫자, 또는 하이픈(-)만 입력 가능합니다." : " "}
        onKeyDown={handleKeyPress}
      />
      <Button
        variant="contained"
        size='large'
        onClick={handleAddContact}
        disabled={isNumberError || !name.trim() || !phoneNumber.trim()}
      >추가</Button>
    </Box>
  )
}

export default ContactForm