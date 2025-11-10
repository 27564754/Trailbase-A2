import { Create, NumberInput, ReferenceInput, SimpleForm, TextInput } from 'react-admin';

export const Book_shelfCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <ReferenceInput source="user_id" reference="users" />
            <TextInput source="title" />
            <TextInput source="description" />
            <TextInput source="cover_image_url" />
            <TextInput source="theme" />
            <TextInput source="colour" />
            <TextInput source="privacy_setting" />
            <NumberInput source="date_created" />
        </SimpleForm>
    </Create>
);