import { DateField, NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';

export const FollowerShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <NumberField source="FollowED_ID" />
            <NumberField source="FollowER_ID" />
            <DateField source="FollowerDate" />
            <TextField source="RequestStatus" />
        </SimpleShowLayout>
    </Show>
);