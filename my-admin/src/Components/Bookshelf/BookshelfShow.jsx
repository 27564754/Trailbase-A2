
import { NumberField, ReferenceField, Show, SimpleShowLayout, TextField } from 'react-admin';

export const Book_shelfShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <ReferenceField source="user_id" reference="users" />
            <TextField source="title" />
            <TextField source="description" />
            <TextField source="cover_image_url" />
            <TextField source="theme" />
            <TextField source="colour" />
            <TextField source="privacy_setting" />
            <NumberField source="date_created" />
        </SimpleShowLayout>
    </Show>
);