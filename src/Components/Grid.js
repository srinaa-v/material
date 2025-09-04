import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function BasicGrid() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid size={8}>
          <Item>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ultricies, magna in venenatis hendrerit, justo nisi bibendum enim, non pretium magna nibh nec nulla. Integer id dictum purus. Cras dictum suscipit nunc, nec efficitur eros consequat ut. Vestibulum lacinia odio sed risus vehicula, at condimentum quam pulvinar. Donec sed risus et mauris rhoncus congue. Morbi sagittis sapien non turpis faucibus aliquet. Vivamus id dolor at nunc varius facilisis. Suspendisse potenti.

</Item>
        </Grid>
        <Grid size={4}>
          <Item>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ultricies, magna in venenatis hendrerit, justo nisi bibendum enim, non pretium magna nibh nec nulla. Integer id dictum purus. Cras dictum suscipit nunc, nec efficitur eros consequat ut. Vestibulum lacinia odio sed risus vehicula, at condimentum quam pulvinar. Donec sed risus et mauris rhoncus congue. Morbi sagittis sapien non turpis faucibus aliquet. Vivamus id dolor at nunc varius facilisis. Suspendisse potenti.

</Item>
        </Grid>
        <Grid size={4}>
          <Item>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ultricies, magna in venenatis hendrerit, justo nisi bibendum enim, non pretium magna nibh nec nulla. Integer id dictum purus. Cras dictum suscipit nunc, nec efficitur eros consequat ut. Vestibulum lacinia odio sed risus vehicula, at condimentum quam pulvinar. Donec sed risus et mauris rhoncus congue. Morbi sagittis sapien non turpis faucibus aliquet. Vivamus id dolor at nunc varius facilisis. Suspendisse potenti.

</Item>
        </Grid>
        <Grid size={8}>
          <Item>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ultricies, magna in venenatis hendrerit, justo nisi bibendum enim, non pretium magna nibh nec nulla. Integer id dictum purus. Cras dictum suscipit nunc, nec efficitur eros consequat ut. Vestibulum lacinia odio sed risus vehicula, at condimentum quam pulvinar. Donec sed risus et mauris rhoncus congue. Morbi sagittis sapien non turpis faucibus aliquet. Vivamus id dolor at nunc varius facilisis. Suspendisse potenti.

</Item>
        </Grid>
      </Grid>
    </Box>
  );
}
