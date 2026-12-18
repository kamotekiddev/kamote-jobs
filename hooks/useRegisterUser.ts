import axios, { AxiosError } from 'axios';
import { useMutation } from '@tanstack/react-query';

import { User } from '@prisma/client';

type Response = {
    data: User;
};

const useRegisterUser = <T>() =>
    useMutation<Response, AxiosError, T>({
        mutationFn: (data) => axios.post('/api/register', data),
    });

export default useRegisterUser;
