import axios, { AxiosError } from 'axios';
import { useMutation } from '@tanstack/react-query';

type Response = {
    data: {};
};

type Error = AxiosError<{ message: string }>;

export const useSelectRole = () =>
    useMutation<Response, Error, string>({
        mutationFn: (role) => axios.put(`/api/user`, { role }),
    });
