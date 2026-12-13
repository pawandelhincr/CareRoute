from sklearn.feature_extraction.text import TfidfVectorizer
import json
groups="""price|cost|how much|total budget|quote|charges|fees|how expensive|rate|kitna kharcha|paisa|kitne ka|kitna lagega|cheap|discount|knee replacement cost
package|what is included|inclusions|everything covered|knee replacement|what do i get|kya milega|kya shamil hai|breakdown|treatment in india|services
visa|medical visa|invitation letter|passport|travel documents|apply for visa|visa kaise milega
flight|airfare|return ticket|plane tickets|fly to india|air travel|round trip|ticket ka paisa
homestay|accommodation|room|how long do i stay|how many nights|hotel|lodging|stay|kitne din|rehna|rehne ka
food|meals|lunch|dinner|breakfast|diet|vegetarian|khana|fooding
airport pickup|cab|transport|local transfers|taxi|airport drop|car
hospital fees|implant|surgery cost|operation|surgeon fees|physiotherapy|surgery includes
companion|attendant|family|wife|husband|bring someone|someone with me|saath
exclusions|extra charges|additional costs|not covered|insurance|hidden fees|extra expenses
fly home|return after surgery|safe to fly|recovery time|when can i fly|travel after surgery
human|real agent|whatsapp|contact|book|appointment|talk to someone|phone number|call me|booking|baat karni|payment|coordinator
where|location|city|address|delhi|which hospital|hospital name|kahan
hello|hi|hey|namaste|good morning|help|how are you
thank you|thanks|bye|shukriya"""
samples=[(q,i) for i,g in enumerate(groups.splitlines()) for q in g.split('|')]
v=TfidfVectorizer(analyzer='char',ngram_range=(3,4))
x=v.fit_transform([' '+q+' ' for q,i in samples])
data=[{k:round(float(n),4) for k,n in zip(v.get_feature_names_out(),v.idf_)},[[i,{str(k):round(float(n),4) for k,n in zip(row.indices,row.data)}] for (_,i),row in zip(samples,x)],v.get_feature_names_out().tolist()]
open('public/model.js','w').write('const faqModel='+json.dumps(data)+';')
