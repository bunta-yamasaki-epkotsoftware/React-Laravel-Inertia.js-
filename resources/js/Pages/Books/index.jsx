import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import BlueButton from '@/Components/BlueButton';
import GreenButton from '@/Components/GreenButton';
import TextareaInput from '@/Components/TextareaInput';
import Select from '@/Components/Select';


export default function Dashboard({auth, books, message}) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const [confirmingBookUpdate, setConfirmingBookUpdate] = useState(false);
    const passwordInput = useRef();
    const titleInput = useRef();
    const contentInput = useRef();
    const categoryInput = useRef();

    const {
        data,
        setData,
        delete: destroy, post, put,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '', title: '', content: '', category: ''
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const confirmBookUpdate = (id, title, content, category) => {
        setData({
            id: id,
            title: title,
            content: content,
            category: category
        });
        setConfirmingBookUpdate(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        post(route('books.store'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const updateBook = (e) => {
        e.preventDefault();

        put(route('books.update', data.id), {
            preserveScroll: true,
            onSuccess: () => closeModal_u(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const deleteBook = (id) => {
        destroy(route('books.destroy', id), {
            preserveScroll: true,
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();
        reset();
    };

    const closeModal_u = () => {
        setConfirmingBookUpdate(false);

        clearErrors();
        reset();
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <BlueButton onClick={confirmUserDeletion}>
                                    登録
                                </BlueButton>

                                <Modal show={confirmingUserDeletion} onClose={closeModal}>
                                    <form onSubmit={deleteUser} className="p-6">
                                        <h2 className="text-lg font-medium text-gray-900">
                                            Are you sure you want to insert new book your account?
                                        </h2>

                                        <p className="mt-1 text-sm text-gray-600">
                                        </p>

                                        <div className="mt-6">

                                            <TextInput
                                                id="title"
                                                type="text"
                                                name="title"
                                                ref={titleInput}
                                                value={data.title}
                                                onChange={(e) =>
                                                    setData('title', e.target.value)
                                                }
                                                className="mt-1 block w-3/4"
                                                isFocused
                                                placeholder="title"
                                            />

                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>
                                        <div className="mt-6">

                                            <TextareaInput
                                                id="content"
                                                type="text"
                                                name="content"
                                                ref={contentInput}
                                                value={data.content}
                                                onChange={(e) =>
                                                    setData('content', e.target.value)
                                                }
                                                className="mt-1 block w-3/4"
                                                placeholder="content"
                                            >
                                            </TextareaInput>

                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>
                                        <div className="mt-6">

                                            <Select
                                                id="category"
                                                name="category"
                                                ref={categoryInput}
                                                value={data.category}
                                                onChange={(e) =>
                                                    setData('category', e.target.value)
                                                }
                                                className="mt-1 block w-3/4"
                                                placeholder="category"
                                                option={['', 'React', 'Vue', 'Laravel']}
                                            >
                                            </Select>

                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>

                                        <div className="mt-6 flex justify-end">
                                            <SecondaryButton onClick={closeModal}>
                                                Cancel
                                            </SecondaryButton>

                                            <BlueButton className="ms-3" disabled={processing}>
                                               登録する
                                            </BlueButton>
                                        </div>
                                    </form>
                                </Modal>
                                <Modal show={confirmingBookUpdate} onClose={closeModal_u}>
                                    <form onSubmit={updateBook} className="p-6">
                                        <h2 className="text-lg font-medium text-gray-900">
                                            Are you sure you want to update this book your account?
                                        </h2>

                                        <p className="mt-1 text-sm text-gray-600">
                                        </p>

                                        <div className="mt-6">

                                            <TextInput
                                                id="title"
                                                type="text"
                                                name="title"
                                                ref={titleInput}
                                                value={data.title}
                                                onChange={(e) =>
                                                    setData('title', e.target.value)
                                                }
                                                className="mt-1 block w-3/4"
                                                isFocused
                                                placeholder="title"
                                            />

                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>
                                        <div className="mt-6">

                                            <TextareaInput
                                                id="content"
                                                type="text"
                                                name="content"
                                                ref={contentInput}
                                                value={data.content}
                                                onChange={(e) =>
                                                    setData('content', e.target.value)
                                                }
                                                className="mt-1 block w-3/4"
                                                placeholder="content"
                                            >
                                            </TextareaInput>

                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>
                                        <div className="mt-6">

                                            <Select
                                                id="category"
                                                name="category"
                                                ref={categoryInput}
                                                value={data.category}
                                                onChange={(e) =>
                                                    setData('category', e.target.value)
                                                }
                                                className="mt-1 block w-3/4"
                                                placeholder="category"
                                                option={['', 'React', 'Vue', 'Laravel']}
                                            >
                                            </Select>

                                            <InputError
                                                message={errors.password}
                                                className="mt-2"
                                            />
                                        </div>

                                        <div className="mt-6 flex justify-end">
                                            <SecondaryButton onClick={closeModal_u}>
                                                Cancel
                                            </SecondaryButton>

                                            <BlueButton className="ms-3" disabled={processing}>
                                                更新する
                                            </BlueButton>
                                        </div>
                                    </form>
                                </Modal>
                        </div>

{message && <div className='text-blue-600 text-center bg-green-100'>{message}</div>}
                        <div>
                            <table className='w-full bg-gray-100 mt-2'>
                                <thead className='bg-blue-200'>
                                    <tr className='text-green-600'>
                                        <th className='border border-gray-400 p-2'>ID</th>
                                        <th className='border border-gray-400 p-2'>Title</th>
                                        <th className='border border-gray-400 p-2'>Content</th>
                                        <th className='border border-gray-400 p-2'>Category</th>
                                        <th className='border border-gray-400 p-2'></th>
                                        <th className='border border-gray-400 p-2'></th>
                                    </tr>
                                </thead>
                                <tbody className='bg-white'>
                                    {books.map((book) => (
                                        <tr key={book.id}>
                                            <td className='border border-gray-400 p-2 text-center'>{book.id}</td>
                                            <td className='border border-gray-400 p-2'>{book.title}</td>
                                            <td className='border border-gray-400 p-2'>{book.content}</td>
                                            <td className='border border-gray-400 p-2'>{book.category}</td>
                                            <td className='border border-gray-400 p-2 text-center'>
                                                <GreenButton onClick={() => confirmBookUpdate(book.id, book.title, book.content, book.category)}>編集</GreenButton>
                                            </td>
                                            <td className='border border-gray-400 p-2 text-center'>
                                                <DangerButton onClick={() => deleteBook(book.id)}>削除</DangerButton>
                                            </td>
                                        </tr>
                                    ))}

                                </tbody>
                            </table>
                        </div>
                    </div>
        </AuthenticatedLayout>
    );
}
