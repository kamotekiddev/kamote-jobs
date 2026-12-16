import { redirect } from 'next/navigation';
import getWorkplaceTypes from '@/actions/getWorkplaceTypes';
import getEmploymentTypes from '@/actions/getEmploymentTypes';
import getCurrentUser from '@/actions/getCurrentUser';
import CreateJobForm from './components/CreateJobForm';

export const metadata = { title: 'Post a job' };

const CreateJob = async () => {
    const user = await getCurrentUser();
    if (user && user.role !== 'recruiter') redirect('/jobs');

    const [{ workplaceTypes }, { employmentTypes }] = await Promise.all([
        getWorkplaceTypes(),
        getEmploymentTypes(),
    ]);

    return (
        <CreateJobForm
            workplaceTypes={workplaceTypes}
            employmentTypes={employmentTypes}
            // TinyMCE keys are meant for the browser; read it here so the client gets it.
            editorKey={process.env.TINY_MCE_EDITOR_KEY}
        />
    );
};

export default CreateJob;
