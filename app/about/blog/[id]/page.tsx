interface Props{
    params: {
        id: string;
    };
}

export default function BlogPost({params}: Props){
    return(
        <div>
            <h1>Article numero : {params.id}</h1>
        </div>
    )
    }