import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/axios';

export const submitInquiry = async (data: { vendor_id: string; message: string; event_date: string }) => {
  const response = await api.post('/inquiries', data);
  return response.data.data;
};

export const fetchMyInquiries = async () => {
  const response = await api.get('/inquiries/mine');
  return response.data.data; // Server returns camelCased aliases: vendorName, eventDate, sentOn
};

export const useSubmitInquiry = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: submitInquiry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['my-inquiries'] });
    },
  });
};

export const useMyInquiries = () => {
  return useQuery({
    queryKey: ['my-inquiries'],
    queryFn: fetchMyInquiries,
    retry: 1
  });
};
