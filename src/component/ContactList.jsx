import React, {useState} from 'react'
import usePhoneBookStore from '../store/usePhoneBookStore';
import { Box, TextField, Typography, Paper, Button } from '@mui/material';

const ContactList = () => {
  const { phoneBook } = usePhoneBookStore();
  const [inputValue, setInputValue] = useState('');
  const [committedSearchTerm, setCommittedSearchTerm] = useState('');  

  const filteredContacts = phoneBook.filter(item=>{
    const nameLower = item.name.toLowerCase();
    const numberLower = item.phoneNumber.toLowerCase();
    const searchLower = committedSearchTerm.toLowerCase();
    
    if (!searchLower.trim()) return true;
    return nameLower.includes(searchLower) || numberLower.includes(searchLower);
  });
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearchClick();      
      e.preventDefault(); 
    }
  };
  
  const handleSearchClick = () => {    
    setCommittedSearchTerm(inputValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box display="flex" justifyContent='center' gap={1} mb={3}>
        <TextField 
          label="연락처 검색"
          variant="outlined"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyPress}          
        />
        <Button
          variant="contained"
          size='large'
          onClick={handleSearchClick}
          sx={{ minWidth: 100 }}
        >
          검색
        </Button>
      </Box>      
      
      {filteredContacts.length > 0 ? (
        filteredContacts.map((item) => (
          <React.Fragment key={item.id}>
            <Box 
              component={Paper} 
              sx={{ p: 2, mb: 1}} 
            > 
              <Typography variant="h6">{item.name}</Typography>
              <Typography variant="body1" color="textSecondary">{item.phoneNumber}</Typography>
            </Box>            
          </React.Fragment>
        ))
      ) : (
        <Box sx={{ p: 2, textAlign: 'center' }}>
          <Typography variant="subtitle1" color="textSecondary">
            {committedSearchTerm 
              ? `'${committedSearchTerm}'에 해당하는 연락처가 없습니다.` 
              : phoneBook.length === 0 ? "저장된 연락처가 없습니다." : "목록이 비었습니다."
            }
          </Typography>
        </Box>
      )}
    </Box>
  )
}

export default ContactList