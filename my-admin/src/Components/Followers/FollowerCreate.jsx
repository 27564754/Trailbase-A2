import { DateInput, Create, NumberInput, SimpleForm, TextInput } from 'react-admin';

export const FollowerCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <NumberInput source="FollowED_ID" />
            <NumberInput source="FollowER_ID" />
            <DateInput source="FollowerDate" />
            <TextInput source="RequestStatus" />
        </SimpleForm>
    </Create>
);