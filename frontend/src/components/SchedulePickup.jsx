import React, { useState, useContext } from 'react';
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  useToast,
  Text,
  Select
} from '@chakra-ui/react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import axios from 'axios';
import { AppContext } from './Context';
import { getCookie } from '../utils/cookie';

const SchedulePickup = () => {
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState('');
  const [wasteType, setWasteType] = useState('');
  const [approxWeight, setApproxWeight] = useState('');
  const toast = useToast();
  // Using AppContext for global state if needed, or get username from cookie.
  const username = getCookie('username');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!time || !wasteType || !approxWeight) {
      toast({
        title: 'Error.',
        description: 'Please fill in all required fields.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Time validation (9 AM to 5 PM)
    const selectedHour = parseInt(time.split(':')[0], 10);
    if (selectedHour < 9 || selectedHour >= 17) {
      toast({
        title: 'Invalid Time.',
        description: 'Please select a time between 9:00 AM and 5:00 PM.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      const formattedDate = date.toLocaleDateString('en-GB'); // DD/MM/YYYY
      const response = await axios.post('http://localhost:8080/pickup/new', {
        username: username || 'Guest',
        date: formattedDate,
        time: time,
        wasteType: wasteType,
        approxWeight: approxWeight
      });

      if (response.status === 200 || response.status === 201) {
        toast({
          title: 'Pickup Scheduled.',
          description: `Your ${wasteType} waste pickup (${approxWeight}kg) has been scheduled for ${formattedDate} at ${time}.`,
          status: 'success',
          duration: 5000,
          isClosable: true,
        });
        setTime('');
        setWasteType('');
        setApproxWeight('');
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to schedule pickup. Please try again.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  return (
    <Box maxW="600px" mx="auto" mt={10} p={6} borderWidth="1px" borderRadius="lg" boxShadow="lg" bg="white">
      <VStack spacing={6}>
        <Heading size="lg" color="green.600">Schedule Waste Pickup</Heading>
        <Text color="gray.600">Select a date and time between 9:00 AM and 5:00 PM.</Text>

        <FormControl id="date" isRequired>
          <FormLabel>Select Date</FormLabel>
          <Box display="flex" justifyContent="center" mb={4}>
            <Calendar
              onChange={setDate}
              value={date}
              minDate={new Date()}
              className="custom-calendar"
            />
          </Box>
          <Text align="center" mt={2} fontWeight="bold" color="green.700">
            Selected Date: {date.toLocaleDateString('en-GB')}
          </Text>
        </FormControl>

        <FormControl id="time" isRequired>
          <FormLabel>Select Time</FormLabel>
          <Input 
            type="time" 
            value={time} 
            onChange={(e) => setTime(e.target.value)} 
            min="09:00" 
            max="17:00"
          />
        </FormControl>

        <FormControl id="wasteType" isRequired>
          <FormLabel>Type of Waste</FormLabel>
          <Select placeholder="Select waste type" value={wasteType} onChange={(e) => setWasteType(e.target.value)}>
            <option value="Organic">Organic (Food, Garden)</option>
            <option value="Plastic">Plastic</option>
            <option value="Paper">Paper & Cardboard</option>
            <option value="Glass">Glass</option>
            <option value="Metal">Metal</option>
            <option value="E-Waste">E-Waste</option>
            <option value="Mixed">Mixed/Other</option>
          </Select>
        </FormControl>

        <FormControl id="approxWeight" isRequired>
          <FormLabel>Approximate Weight (in kg)</FormLabel>
          <Input 
            type="number" 
            placeholder="e.g. 5"
            value={approxWeight} 
            onChange={(e) => setApproxWeight(e.target.value)} 
            min="1"
          />
        </FormControl>

        <Button 
          colorScheme="green" 
          width="full" 
          onClick={handleSubmit}
          mt={4}
        >
          Schedule Pickup
        </Button>
      </VStack>
      <style>{`
        .custom-calendar {
          border: 1px solid #e2e8f0;
          border-radius: 0.5rem;
          padding: 10px;
          font-family: inherit;
        }
        .react-calendar__tile--active {
          background: #38A169 !important;
          color: white;
        }
        .react-calendar__tile--now {
          background: #C6F6D5;
        }
      `}</style>
    </Box>
  );
};

export default SchedulePickup;
