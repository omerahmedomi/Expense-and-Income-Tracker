import React from "react";
import Header from "../components/Header";
import {
  CreditCard,
  CreditCardIcon,
  LucideCreditCard,
  IdCard,
  Wallet2,
  HandCoins,
} from "lucide-react";

const Dashboard = () => {
  return (
    <>
      <Header />
      
      <div className=" lg:ml-70 contents-wrapper px-5 py-6 bg-red-500 lg:h-svh lg:overflow-y-scroll">
        <div className="amounts flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:justify-center">
          <div className="total-balance flex items-center gap-x-6 px-6 py-6 rounded-2xl shadow border border-blue-50">
            <span className="rounded-full bg-purple-500 p-4">
              <CreditCardIcon className="text-white" size={25} />
            </span>
            <div className="space-y-1">
              <h3 className=" text-sm text-gray-500">Total Balance</h3>
              <p className=" text-[22px]">USD 0</p>
            </div>
          </div>
          <div className="total-balance flex items-center gap-x-6 px-6 py-6 rounded-2xl shadow border border-blue-50">
            <span className="rounded-full bg-orange-500 p-4">
              <Wallet2 className="text-white" size={25} />
            </span>
            <div className="space-y-1">
              <h3 className=" text-sm text-gray-500">Total Income</h3>
              <p className=" text-[22px]">USD 0</p>
            </div>
          </div>
          <div className="total-balance flex items-center gap-x-6 px-6 py-6 rounded-2xl shadow border border-blue-50">
            <span className="rounded-full bg-red-500 p-4">
              <HandCoins className="text-white" size={25} />
            </span>
            <div className="space-y-1">
              <h3 className=" text-sm text-gray-500">Total Expense</h3>
              <p className=" text-[22px]">USD 0</p>
            </div>
          </div>
        </div>
        <div className="extra-info"></div>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga exercitationem assumenda, nulla est eveniet esse iure eius dolor quae, deserunt doloribus. Iusto id est temporibus maiores labore. Optio, impedit laboriosam!
        Obcaecati voluptatem dolorem quis eius, temporibus id. Sed nam a, at adipisci beatae iure dolore fugit expedita eum magni natus non dolor ipsa doloremque fuga veritatis unde, omnis modi delectus?
        Inventore aliquam deserunt tempore ut itaque ullam temporibus perferendis corrupti quas unde, quo culpa officiis neque similique animi explicabo iste distinctio facilis nostrum eos sed? Voluptates neque odit consequatur. Earum!
        Aspernatur nemo ad ipsa maxime ex architecto, dolor vero libero tempore reprehenderit sunt non sed, quasi fuga porro quod illum? Quam aliquid aut fugit labore temporibus, velit incidunt nisi pariatur!
        Itaque tempore a, natus quos, cupiditate minima laboriosam aliquid magni quo odio, architecto facilis explicabo! Natus quam nihil excepturi reiciendis reprehenderit! Inventore perferendis autem debitis! Soluta ducimus laboriosam repellat fugit?
        Dicta provident ipsum, labore nesciunt ipsam perspiciatis ea commodi nisi cumque repellendus praesentium incidunt voluptatem deleniti non deserunt sed voluptatum possimus ad impedit. Quod alias earum officiis? Labore, voluptate id.
        Accusantium sequi fuga laborum, dolore sit possimus enim consequuntur similique adipisci fugiat molestias provident dignissimos! Quas magnam nam autem nobis, dicta soluta, illo dolore blanditiis ipsum ipsam voluptatum facilis reprehenderit.
        Minus placeat ut quisquam expedita mollitia quis distinctio. Asperiores aliquam suscipit corporis, quae inventore accusantium placeat distinctio quidem quaerat explicabo. Expedita recusandae ab porro doloribus itaque nostrum ex, libero soluta!
        Aspernatur fugiat iste veniam nesciunt sequi sed vero id nihil iusto voluptatem debitis rerum inventore saepe qui odit ipsum, sint necessitatibus et officia, minus numquam nemo commodi omnis! Ipsa, labore.
        Tempora qui debitis, eveniet, quas consectetur iusto odio sint quasi quibusdam deserunt maiores libero aliquid sequi similique ipsa in officia tempore! Fugiat aperiam, doloremque eos nihil impedit quisquam magni natus!
        Architecto dignissimos ea a molestiae sequi optio corrupti veritatis impedit unde cumque, hic ipsa modi dolorem quia officiis odit? Laborum impedit nobis officiis modi rerum dolores autem esse quaerat inventore!
        Tempore, pariatur minima, explicabo veniam voluptas autem voluptates repellat tempora consectetur asperiores nam ab dignissimos, impedit architecto! Totam nemo distinctio ipsam corporis vero, tenetur, atque illo fugit necessitatibus, sapiente natus.
        A libero iusto impedit nesciunt perspiciatis placeat quo qui quae rerum quas voluptatum, quaerat sapiente pariatur laudantium provident veniam facere porro iure consequatur, esse quibusdam tempore odit, nemo iste! Dolorem.
        Qui nulla animi repellat praesentium nisi, deserunt dolorum quam dolore, incidunt perferendis aperiam voluptatum officiis iste. Minima aspernatur itaque, soluta explicabo sed cupiditate quaerat et odio pariatur, accusantium, distinctio molestias.
        Voluptatem nobis quas id distinctio reprehenderit corporis magnam, in eveniet quia voluptatibus eos commodi totam velit dicta expedita aliquam, deleniti a incidunt excepturi culpa sapiente eum sunt? Placeat, commodi officia.
        Deleniti odit possimus dicta ratione dolor neque molestiae. Vel reiciendis doloribus a voluptate illum, cumque pariatur enim ex, consequuntur mollitia atque quod, est hic dignissimos illo tempora iste modi accusantium?
        Maxime necessitatibus natus voluptate inventore deserunt sint a at numquam blanditiis quis quos totam quae, fuga, aspernatur minima optio temporibus architecto similique eveniet. Unde quisquam tenetur vel nam dolore suscipit.
        Itaque odio at similique voluptatem perferendis adipisci dolorem! Ad consequatur blanditiis earum, quibusdam repellat omnis. Ab, facilis. Esse reprehenderit dolor quis nesciunt sapiente. Inventore nobis amet perferendis maxime quia deleniti.
        Rem facilis illo nam sint deleniti similique voluptatibus nesciunt quisquam repellendus a quis quos, quibusdam beatae ea quia officiis aspernatur aut veritatis saepe non. Temporibus at dolorem hic obcaecati quaerat.
        Consequatur deleniti nostrum ullam excepturi numquam doloremque sint quasi? Asperiores quidem assumenda aspernatur! Enim aliquid molestias nostrum, laboriosam vitae, a ex qui commodi recusandae assumenda sit maiores. Repudiandae, illum voluptates.
        Aliquam beatae eius repellat nam perferendis temporibus exercitationem, ut reiciendis ipsam praesentium officiis id minima, cum et aut aperiam mollitia dolorem dolorum nihil, commodi modi! Consequatur aut unde illo deserunt!
        Quas quis aut ea aspernatur adipisci impedit? Nisi molestiae omnis, autem quidem doloribus repellendus ducimus consectetur consequatur exercitationem mollitia beatae? Unde nulla velit quasi rerum, ullam doloribus ipsa mollitia nihil.
        Vel quaerat mollitia reiciendis vitae corporis autem, adipisci eius fuga tenetur sequi inventore! Minima, enim aliquid quasi inventore ducimus nemo facilis facere perspiciatis harum iusto sunt tempora, corporis temporibus tenetur.
        Impedit harum at rerum non, accusamus qui similique modi facilis asperiores! Perferendis vero rem possimus dicta mollitia, expedita perspiciatis, minima totam nemo culpa commodi aspernatur iste sint. Consequuntur, laborum nisi?
        Laboriosam animi repellendus temporibus provident ex consequuntur in, ipsa soluta? Ut provident quam sapiente illo asperiores voluptates pariatur ea nihil odit adipisci, neque quos incidunt. Temporibus exercitationem dolorem cumque fugiat?
        Sequi nemo nulla nihil eaque hic et possimus. Accusantium veniam consequuntur fugit magni corporis, alias tenetur, commodi eius quod cum perspiciatis architecto, odio labore ea similique explicabo rerum ad deserunt.
        Eaque aliquam optio dignissimos autem quibusdam quidem dolores quam, exercitationem sit itaque a rerum fugit omnis totam earum officiis molestias deleniti ut eligendi harum unde ex beatae iure laboriosam. Aliquid.
        Consequuntur dolores ea, labore adipisci rerum nulla distinctio quas ducimus voluptas! Alias aut ad at dignissimos! Delectus maiores perspiciatis repellendus sit consequatur, et quis animi? Repudiandae tenetur fugiat debitis provident!
        Accusantium nam earum temporibus esse, modi enim ratione veniam praesentium itaque molestias quam quaerat mollitia quod voluptates! Illo commodi, molestias doloremque aut excepturi laborum beatae laudantium blanditiis, provident odit eaque!
        Exercitationem modi accusamus nam culpa nihil vel sint! Rerum placeat, tempore natus ex perspiciatis at! Exercitationem aperiam odit totam consequatur, doloremque optio, nihil corrupti cumque maxime officiis doloribus modi accusantium?
        Quidem natus voluptate ratione illo? Voluptate voluptatibus nisi voluptatum quae hic dicta iste corrupti dolor incidunt atque rerum aliquid eos minima quas tempora quos cumque, natus impedit aliquam fugit. Corporis?
        Id labore repellat, necessitatibus reprehenderit eum minus nobis ullam eaque, a cum sed magnam, commodi soluta officiis excepturi! Alias quas culpa odio quis molestias maxime quo minima nisi quibusdam cumque?
        Architecto voluptatibus et sapiente aliquam illo at dignissimos maxime nostrum? Totam obcaecati magnam quae veritatis rerum! Cupiditate quas quia autem? Quo eaque delectus ducimus maiores. Nisi deserunt nemo beatae perspiciatis!
        Cupiditate enim recusandae in illo. Fuga dolores ratione ducimus sapiente aliquid, sed illo doloremque vel! Quisquam cumque perspiciatis deserunt beatae reprehenderit itaque recusandae quod, officiis adipisci rerum, nihil id blanditiis.
        Inventore repudiandae vero, magni delectus nulla aliquam dolores asperiores est omnis quidem quae suscipit mollitia laboriosam, id expedita iste enim eum ducimus ex tenetur, error ea. Distinctio ad rerum eius.
        Dicta non ipsum ea quod esse blanditiis consequuntur a voluptate molestias repudiandae architecto totam reiciendis aperiam quisquam dignissimos quidem impedit aliquam ipsam fuga dolore mollitia, itaque veniam laboriosam. Voluptatum, saepe!
        Voluptatum omnis non nam rerum maxime explicabo architecto quibusdam sit accusantium dolore error quas, unde ex quaerat et nesciunt aut! A non aspernatur aliquid in repudiandae consequatur officia illo iste.
        Distinctio quasi corrupti doloremque! Corporis soluta odio doloremque debitis repellendus aperiam eveniet ea ipsa temporibus molestias totam repudiandae, quae ipsum natus officia provident aliquam molestiae reprehenderit blanditiis omnis! Perspiciatis, commodi?
        Asperiores consequuntur ullam dolore facilis harum cumque delectus quibusdam voluptates, eligendi at deserunt minus, illum quas natus, nihil nesciunt tenetur illo debitis laboriosam dolorem enim rem. Saepe dolor vel modi.
        Numquam, similique? Dicta temporibus mollitia doloribus error quaerat, aperiam rerum veniam cupiditate minus alias dolore, enim, id dolorum porro nulla voluptate similique blanditiis veritatis. Nobis qui soluta ducimus cum nesciunt?
        Aspernatur, excepturi accusamus, dolorem iure illo consectetur voluptates alias vero eius nihil rerum optio sapiente, tempora provident quae doloribus nam molestias enim quas ipsa. Quisquam reiciendis eligendi nihil quae reprehenderit.
        Fugit at, necessitatibus animi quisquam doloribus nisi tenetur amet veritatis nam? Iusto sit natus esse labore. Error dolore facilis similique aspernatur dolor voluptatum nam nostrum, inventore quas natus ipsum laborum?
        Architecto doloribus libero omnis aut earum culpa tempora excepturi saepe dolores sequi! Voluptates laudantium cum nam. Quibusdam delectus magnam qui ex temporibus nihil distinctio, ullam quam? Sunt commodi dolor ea!
        Aspernatur, iusto soluta. Vitae quod, modi nemo molestiae nulla magni quis. Voluptatem commodi accusamus atque temporibus tempore in reprehenderit odio aliquid eligendi iusto, consequuntur error ea cupiditate tenetur eum laudantium.
        Laudantium rem, animi voluptatum expedita, omnis voluptates exercitationem cum reprehenderit id odio ex soluta deleniti asperiores accusamus adipisci! Blanditiis asperiores incidunt nulla ad fuga alias earum neque eligendi facilis ea?
        Ea at expedita labore sit dolore aspernatur molestias! Consectetur nam dolor voluptate, adipisci quasi ipsam aut itaque optio quia quo repudiandae quae laborum delectus sapiente, voluptates iure. Aperiam, corporis fuga?
        Tempora illum odit blanditiis possimus labore doloribus quas quis veniam explicabo aliquid non quasi voluptates distinctio earum beatae, odio ducimus sunt veritatis ad eaque libero iusto eius. Error, rerum labore.
        Quidem voluptatem placeat doloribus itaque deserunt temporibus, eius a rerum odit ut excepturi debitis officiis animi sint, voluptatum assumenda quasi magni est quis quae corrupti aperiam dolores cum! Aspernatur, earum.
        Ipsa tempora aliquam voluptates, reprehenderit consequatur, voluptatem veritatis quo necessitatibus id velit veniam possimus est magni voluptatibus quae officia! Cupiditate consequuntur nihil asperiores placeat amet sunt eveniet excepturi vel reiciendis.
        Consequatur illum saepe eum voluptatibus necessitatibus fugit architecto ullam, vitae possimus sunt. Atque molestiae nulla aspernatur deserunt ut earum amet? Tempore velit sunt laboriosam labore minus nemo perferendis cupiditate nostrum!
        Nam autem iure animi voluptatibus tempore illum ea libero repudiandae provident officiis, pariatur, mollitia, exercitationem obcaecati perspiciatis explicabo qui praesentium eos vitae. Cumque minima, facere pariatur veniam ea excepturi? Error?
        Officia, fuga. Aliquid amet laudantium suscipit illo iusto sit repellat distinctio beatae fugit impedit facere molestiae, nobis ullam porro! Cum eaque impedit deleniti exercitationem maxime eius fugit ipsum ab commodi.
        Voluptas, quaerat, provident obcaecati ex reprehenderit enim dolor earum, ipsa iste fugiat et animi. Eos, velit. Velit ad ullam molestias voluptatum dolorum a praesentium enim aperiam. Illum eos temporibus quaerat!
        Consectetur, ipsa! Commodi quasi ab voluptatum laudantium. Minus in, numquam ducimus animi molestias praesentium debitis id reprehenderit. Quo ratione velit excepturi laudantium doloribus assumenda, numquam culpa perspiciatis suscipit nemo adipisci.
        Natus id itaque veritatis odio ullam impedit perspiciatis, accusantium dolorum excepturi ipsa, aliquam voluptatum repudiandae, possimus eligendi! Maiores libero harum mollitia totam. Minima earum in quisquam tempora distinctio aut delectus.
        Ex eligendi, sequi in asperiores ut magnam quibusdam ipsa vel eum accusamus explicabo eos, nihil quaerat amet omnis rem excepturi. Expedita beatae, nobis dicta doloremque doloribus odio non nulla cumque.
        Dolore numquam incidunt iure a, rem alias nemo, minima ab obcaecati facere atque illo molestias. Mollitia, exercitationem doloremque! Ipsum tempora totam vero veritatis numquam iure ullam iusto similique? Maiores, quaerat?
        Beatae, labore soluta quam pariatur accusamus et cumque eligendi temporibus magni blanditiis vel optio. Harum, quibusdam, dolor exercitationem ipsa neque, expedita deleniti provident magni a repudiandae assumenda accusamus itaque perspiciatis.
        Sequi odio corrupti labore eos reprehenderit consequatur veritatis voluptate animi officiis repellat reiciendis quas velit non quaerat perferendis cumque, commodi deleniti iure dolores impedit minima autem culpa pariatur debitis. Nam.
        Odio vel beatae voluptatum sunt expedita tenetur maiores voluptatibus aut reprehenderit culpa, iure provident est reiciendis laboriosam commodi velit nam corrupti temporibus id porro perferendis necessitatibus fuga ipsa. Totam, ut?
        Temporibus deleniti recusandae ut placeat illum libero, dolor laborum exercitationem delectus reprehenderit animi blanditiis suscipit voluptas, explicabo odit magnam nesciunt pariatur fuga omnis eius eligendi at ea praesentium a. Aperiam?
        Ut quibusdam totam alias beatae nisi provident! Possimus sapiente aperiam consequuntur pariatur odit minus repellendus eius cum, sequi ipsum reprehenderit inventore accusamus eveniet sit aliquam nemo vel voluptates. Voluptate, suscipit.
        Laboriosam tenetur culpa dicta quos fuga corrupti nulla distinctio in beatae dolorum necessitatibus voluptates iure, minima impedit molestias sequi facere alias quas quasi! Corrupti quisquam dolore illo ipsam incidunt et.
        Facere consectetur maiores ad saepe earum itaque! Veniam alias quidem, repellat excepturi tempora non aut ipsa est nulla id labore fugiat optio adipisci necessitatibus praesentium animi deserunt eius amet possimus!
        Cum excepturi quisquam natus dolorem sunt nemo sint saepe consequuntur ad eaque fugiat, blanditiis, veritatis quo iusto voluptate nihil porro! Possimus accusantium accusamus mollitia eligendi nisi dicta doloremque impedit neque!
        Animi nesciunt, ipsam maiores possimus quis expedita fuga quia error cumque reprehenderit, optio, dolore a? Adipisci, aliquam tempora quasi consectetur dignissimos quia accusantium cum? Perspiciatis molestias eligendi porro cupiditate laudantium?
        Ab voluptas veniam assumenda nemo sequi reprehenderit esse aspernatur, ullam accusantium sed porro, quod distinctio atque neque ex dolores quibusdam cupiditate vitae impedit saepe perferendis officiis harum. Molestiae, possimus. Laudantium.
        Accusamus labore reprehenderit deleniti, sint ut laborum nulla eligendi harum ipsa sed fugiat perferendis magnam ex quod at optio officiis, qui atque maiores recusandae mollitia repellendus veniam nostrum! Aut, culpa!
        Magni, aperiam reprehenderit ullam quasi fuga fugit soluta minima iusto. Saepe aperiam itaque assumenda quae perferendis voluptatum rerum similique eos veniam! Ut et quam autem magni ratione. Sed, architecto nesciunt.
        Architecto fuga doloremque et nulla, dolorum commodi iste excepturi optio harum fugiat dolorem voluptatibus maiores minus ipsum accusamus enim blanditiis odit nesciunt esse unde ea facilis adipisci, tempore autem! Laboriosam.
        Inventore illo sunt sit. Aspernatur iusto rem error facilis modi est dignissimos aliquid inventore sapiente optio dolor cum, assumenda quis officiis ducimus eligendi illo ipsam minus perspiciatis laborum molestias asperiores.
        Optio aperiam inventore pariatur aut ipsam culpa, natus aspernatur accusamus dolorum odit. Sed quae provident et, perferendis nihil est? Eveniet tenetur possimus, consequuntur asperiores quas esse debitis officia fugiat laudantium.
        Corrupti eaque amet iure voluptates blanditiis illum dicta provident eligendi sed eos? Excepturi incidunt iusto odio distinctio amet dolore, numquam rem esse pariatur! Sint iste optio sunt quia inventore consequatur.
        Voluptatibus, maxime. Quidem beatae provident inventore debitis iste fugiat praesentium asperiores nesciunt sint, amet voluptas suscipit cumque illo veniam alias natus numquam velit maxime nobis blanditiis saepe aliquid. Harum, sint.
        Ex odit hic assumenda fugit. Eum porro totam alias itaque molestiae velit officia eveniet iste tenetur placeat dolorum facilis excepturi ab, laborum molestias nobis soluta perferendis optio, animi quas! Nobis!
        Deleniti quibusdam, blanditiis veniam maxime explicabo atque facilis iure, reprehenderit ratione eum corrupti? Ea, nihil omnis neque atque doloremque iure numquam veritatis temporibus ipsum delectus rerum, provident vel perferendis officia.
        Odio illum maiores aliquam, repudiandae iste expedita repellat earum consequatur a consequuntur sunt tenetur aspernatur rerum libero voluptatum perspiciatis nisi laboriosam praesentium labore reiciendis, unde minus similique ad. Vero, consectetur?
        Molestiae minus harum eligendi voluptates temporibus dolore distinctio fugiat earum, ipsa blanditiis dicta hic eveniet, vitae totam. Explicabo excepturi non assumenda quidem dolorum et, neque magnam fuga! Labore, iusto mollitia.
        Ut veniam laboriosam ducimus. Facilis perspiciatis architecto dolores cupiditate nostrum mollitia, illum, unde optio vel aut iste officia molestias nulla iure nesciunt eaque dolorum sint voluptates a, incidunt deserunt natus.
        Deserunt at numquam non illo impedit ex illum laboriosam id cumque doloribus? Quaerat similique beatae molestiae? Incidunt quisquam dolore eum illo nisi, enim non cupiditate pariatur quis porro aut officia?
        Facere repudiandae quia qui obcaecati, delectus vitae natus mollitia temporibus consectetur asperiores numquam sunt aliquid incidunt quos in libero officiis repellat quisquam dolores atque voluptate. Explicabo asperiores odit quo! Libero.
        Similique adipisci est architecto dolorum ut repudiandae alias eius sit iure quos ea labore minus, qui, sapiente dolores enim autem aliquid inventore doloribus doloremque sunt perferendis vel aut eveniet? Molestias.
        Obcaecati ipsa accusamus ea vel expedita, nemo omnis in veniam rem, asperiores et exercitationem dolore repellendus nam dolorum non quam odio voluptatibus cumque? Ducimus dolore tempora praesentium, dignissimos tenetur necessitatibus.
        Repellendus ab magnam ea facere. Non quae necessitatibus placeat qui voluptate ab, voluptatem aut maiores maxime suscipit recusandae deleniti aliquid iusto omnis laborum hic similique numquam provident totam cumque repellat!
        Et at veritatis, veniam sit fugiat, quasi nemo, reprehenderit voluptates autem beatae sint iusto laudantium eum ut nulla rerum earum tempora numquam similique dolores officiis magnam cum. Incidunt, ex laborum.
        Culpa quos magni recusandae quas autem ipsa laudantium reiciendis quis vitae! Accusantium voluptas odio explicabo? Maiores cumque nobis iure numquam optio quasi impedit consequatur quas quis corporis minus, laborum sunt?
        Saepe aperiam eius amet repudiandae sapiente laudantium fuga velit inventore voluptatum nam maiores, quos repellendus obcaecati doloremque ducimus illo. Accusamus cupiditate nisi magni fuga ratione, sunt laudantium praesentium porro nobis?
        Officia nesciunt dicta, enim, eos error maxime quod, nostrum accusamus placeat excepturi minus illo quo aperiam quaerat soluta. Eum animi porro distinctio. Odit, eaque explicabo ad quibusdam nesciunt quo minima.
        Vero suscipit repellendus vel, aut velit aliquam, obcaecati doloremque labore tenetur ducimus quo inventore quaerat ea at illo! Quia repellendus error animi deleniti consectetur modi dignissimos natus eveniet fugit repudiandae!
        Recusandae, facere saepe fugit consequuntur est omnis! Illum modi voluptatibus maxime debitis ut odio rerum sequi placeat amet non, eaque, commodi quam numquam magni incidunt quaerat, voluptatem fugiat doloribus quo.
        Delectus natus, iure recusandae quas adipisci laborum! Sit distinctio dolores accusantium quo incidunt autem id iste expedita repellendus, ab nam quaerat, veritatis ea odit quod atque esse suscipit? Officiis, minima.
        Assumenda facere quidem quibusdam, nisi obcaecati sequi impedit quia rerum doloribus, sint aliquam reiciendis autem. Suscipit odio, voluptatum eveniet tempore voluptas adipisci architecto veritatis provident et nesciunt soluta! Perferendis, quas.
        Iste alias earum pariatur, explicabo quas dicta nobis voluptatibus aperiam minus laudantium laborum eaque neque officiis, ratione velit tempora totam rem libero aliquid quidem architecto? Fugiat inventore optio veniam magni!
        Delectus laudantium eum facere nesciunt earum vel maxime unde et, molestiae quos nobis quisquam repudiandae assumenda? Praesentium non harum aperiam, quo maxime unde ad, cum quos, vero dolores quidem eaque.
        Quis officia nisi porro. Dolorem delectus quaerat natus in dolorum illum, hic, assumenda corporis soluta rem voluptatem maxime tenetur obcaecati optio impedit facilis error iste quod minus doloremque officiis reiciendis.
        Cum maxime repellat quam, ea cupiditate beatae ratione vitae ut, aperiam voluptas recusandae ullam voluptates! Totam numquam vel, deleniti sapiente porro adipisci animi voluptas delectus minima eveniet quod id doloribus.
        Alias tenetur porro fuga veritatis obcaecati, consequuntur temporibus ad saepe hic, corporis odit velit commodi ab necessitatibus totam minus assumenda atque sit officia nesciunt, aspernatur labore? Non quaerat eveniet nobis!
        Quasi officiis accusantium reiciendis non aspernatur sequi saepe odit aut repellendus reprehenderit assumenda atque ipsum voluptatibus labore aliquid cumque fuga culpa, molestiae dolorum similique molestias unde ratione. Eos, quis nihil.
        Architecto aliquam fuga eaque quibusdam magni ipsum ratione minus suscipit ipsam, modi totam explicabo, praesentium tenetur incidunt vero molestiae libero assumenda, inventore recusandae! Quod aperiam ullam voluptate ducimus vitae numquam.
        Cum vero officiis consectetur architecto expedita quibusdam repellendus, mollitia ad quis earum amet vitae tenetur assumenda exercitationem accusantium vel officia voluptas atque dolorum, nesciunt ab odio? Sit consequuntur ea temporibus?
      </div>
    </>
  );
};

export default Dashboard;
