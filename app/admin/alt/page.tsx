'use client'

import {CButton} from "@/shared/ui/button";
import {IButtonProps} from "@/shared/ui/button/Button";
import DeviceCard from "@/shared/table/DeviceCard";
import {ADMIN_CONFIGS_PAGE, ADMIN_OBJECTS_ADD_PAGE, ADMIN_OBJECTS_PAGE, ADMIN_USERS_PAGE} from "@/config/links";
import CustomTable from "@/shared/table/DeviceCard";
import './admin.css'
import * as React from 'react';
import { Box, Grid, Typography, Link, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';


// Данные для карточек
const deviceData = [
  { id: 1, device: 'Reg 1', status: 'online', time: '08:16:55', power: '3 Вт/ч', address: '192.168.1.123', isSelected: false, showParameters: false },
  { id: 2, device: 'Reg 1', status: 'online', time: '08:16:55', power: '3 Вт/ч', address: '192.168.1.123', isSelected: false, showParameters: false },
  { id: 3, device: 'Reg 1', status: 'online', time: 'Время работы: 08:16:55', power: 'Мощность: 3 Вт/ч', address: 'Адрес: 192.168.1.123', isSelected: true, showParameters: false },
  { id: 4, device: 'Параметры', status: 'online', isSelected: false, showParameters: true },
  { id: 5, device: 'Reg 1', status: 'offline', time: 'Время работы: 08:16:55', power: 'Мощность: 3 Вт/ч', address: 'Адрес: 192.168.1.123', isSelected: false, showParameters: false },
];

export default function DashboardView() {
  return (
    <Box sx={{ flexGrow: 1, p: 4, bgcolor: '#f5f5f5' }}>
      <Stack direction="row" justifyContent="flex-end" sx={{ mb: 4 }}>
        <Link href="#" underline="hover" sx={{ display: 'flex', alignItems: 'center', color: '#5379F8', fontWeight: 'bold' }}>
          <Typography variant="body1" sx={{ mr: 1 }}>
            Табличный вид
          </Typography>
          <ArrowForwardIcon fontSize="small" />
        </Link>
      </Stack>

      <Grid container spacing={3}>
        {deviceData.map((device) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={device.id}>
            <DeviceCard {...device} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}