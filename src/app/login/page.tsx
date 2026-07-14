'use client';

import Link from 'next/link';
import { LuUserRound, LuKeySquare } from "react-icons/lu";

import { Input, InputPassword } from "../../components/inputs/input";
import { Checkbox } from "../../components/inputs/checkbox";
import { useRouter } from 'next/navigation';


let sector = "Recepção"
export default function RootLayout({ children }: { children: React.ReactNode; }) {
    const router = useRouter();

    return (
        <main className="w-full h-full flex ">
            <section className="w-1/2 h-full flex flex-col items-center justify-center">
                <div className="rounded-xl h-[40rem] w-[40rem] flex flex-col items-center justify-center space-x-3 p-7 ">
                    <div className="flex items-center flex-col h-auto w-auto">
                        <strong className="text-4xl ">Acessar o Control Keys</strong>
                        <p className="text-2xl">Controle de Entrega de Chaves – {sector}</p>
                    </div>
                    <form className="flex flex-col items-start w-full">
                        <div className="flex flex-col items-start w-full">
                            <Input
                                label="Usuário ou matrícula"
                                id="user"
                                placeholder="Digite seu usuário ou sua matrícula"
                                Icon={<LuUserRound className="size-6 mr-3 text-input-borderDefault group-has-[:focus]:text-input-borderActive" />}
                            />
                        </div>
                        <div className="flex flex-col items-start w-full">
                            <InputPassword
                                id="pass"
                                label="Sua senha"
                                placeholder="Digite sua senha"
                                Icon={<LuKeySquare className="size-6 mr-3 text-input-borderDefault group-has-[:focus]:text-input-borderActive" />}
                                type="password"
                            />
                        </div>
                        <div className="flex justify-between w-full my-4">
                            <Checkbox label="Mantenha-se conectado" />
                            <Link href="/" className="underline italic text-primary w-auto">Esqueceu sua senha?</Link >
                        </div>
                        <Link
                            href="/home"
                            className="w-full h-14 bg-primary text-white font-medium py-2.5 px-4 rounded-lg transition duration-200 shadow-sm"
                        >Acessar Painel
                        </Link>
                        <button
                            className="w-full h-14 bg-primary text-white font-medium py-2.5 px-4 rounded-lg transition duration-200 shadow-sm"
                        >Acessar Painel</button>

                    </form>
                </div>
            </section>
            <section className="w-1/2 h-full flex items-center justify-center py-8 pr-8">
                <div className="h-full w-full bg-backgroundColor-dark-blue rounded-3xl" /> {/* Bannner aqui */}
            </section>
        </main>
    );
}