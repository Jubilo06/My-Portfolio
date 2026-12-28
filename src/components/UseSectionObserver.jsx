import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import { Stack } from '@mui/material';
import React from 'react';

// The function definition is at the top level, as it should be.
const UseSectionObserver = ({ children, id, onInView, isFirstSection = false, isLastSection = false }) => {
  
  let options = {};

  // This `if/else if/else` block is correctly placed INSIDE the component function.
  if (isFirstSection) {
    options = {
      threshold: 0.6,
    };
  } 
  else if (isLastSection) {
    options = {
      threshold: 0.7,
    };
  }
  else {
    options = {
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0,
    };
  }

  // This hook call is correctly placed INSIDE the component function.
  const { ref, inView } = useInView(options);

  // This useEffect is also correctly placed INSIDE the component function.
  useEffect(() => {
    if (inView) {
      onInView(id);
    }
  }, [inView, id, onInView]);

  // The return statement is the last thing INSIDE the component function.
  
  return (
    <Stack ref={ref} id={id} sx={{  justifyContent:'center', alignItems:'center' }}>
      {children}
    </Stack>
  );
};

// The export is at the top level, after the component is defined.
export default UseSectionObserver;